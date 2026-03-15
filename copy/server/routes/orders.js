import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import {
  createOrder,
  getAllOrders,
  getCart,
  getOrdersForUser,
  setCart,
} from "../data/store.js";
import { getProductById } from "../data/products.js";

const router = Router();

// Create an order from current cart
router.post("/", requireAuth, (req, res) => {
  const cart = getCart(req.user.id);
  if (!cart.length) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const itemsWithDetails = [];
  let total = 0;

  for (const item of cart) {
    const product = getProductById(item.productId);
    if (!product) continue;
    const lineTotal = product.price * item.quantity;
    total += lineTotal;
    itemsWithDetails.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      lineTotal,
    });
  }

  if (!itemsWithDetails.length) {
    return res.status(400).json({ message: "No valid products in cart" });
  }

  const order = createOrder({
    userId: req.user.id,
    items: itemsWithDetails,
    total,
  });

  // Clear cart after checkout
  setCart(req.user.id, []);

  res.status(201).json({ order });
});

// Current user's orders
router.get("/", requireAuth, (req, res) => {
  const orders = getOrdersForUser(req.user.id);
  res.json({ orders });
});

// Admin: all orders
router.get("/admin/all", requireAuth, requireRole("admin"), (req, res) => {
  const orders = getAllOrders();
  res.json({ orders });
});

export default router;

