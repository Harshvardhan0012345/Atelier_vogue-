import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getCart, setCart } from "../data/store.js";
import { getProductById } from "../data/products.js";

const router = Router();

// Get current cart
router.get("/", requireAuth, (req, res) => {
  const items = getCart(req.user.id);
  res.json({ items });
});

// Add or update item
router.post("/", requireAuth, (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity == null) {
    return res.status(400).json({ message: "productId and quantity required" });
  }

  const product = getProductById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const qty = Number(quantity);
  if (qty <= 0) {
    return res.status(400).json({ message: "Quantity must be positive" });
  }

  const cart = getCart(req.user.id);
  const existing = cart.find((i) => i.productId === String(productId));
  if (existing) {
    existing.quantity = qty;
  } else {
    cart.push({ productId: String(productId), quantity: qty });
  }

  setCart(req.user.id, cart);
  res.json({ items: cart });
});

// Remove item
router.delete("/:productId", requireAuth, (req, res) => {
  const cart = getCart(req.user.id);
  const filtered = cart.filter((i) => i.productId !== String(req.params.productId));
  setCart(req.user.id, filtered);
  res.json({ items: filtered });
});

export default router;

