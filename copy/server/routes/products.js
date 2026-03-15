import { Router } from "express";
import { products, getProductById } from "../data/products.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

// Public: list products (optional filters: category, bestSeller)
router.get("/", (req, res) => {
  const { category, bestSeller } = req.query;
  let result = [...products];

  if (category) {
    result = result.filter((p) => p.category === String(category));
  }
  if (bestSeller === "true") {
    result = result.filter((p) => p.isBestSeller);
  }

  res.json({ products: result });
});

// Public: single product
router.get("/:id", (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json({ product });
});

// Admin / seller: create product
router.post("/", requireAuth, requireRole("admin", "seller"), (req, res) => {
  const { id, name, price, category } = req.body;
  if (!id || !name || price == null || !category) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  const existing = getProductById(id);
  if (existing) {
    return res.status(400).json({ message: "Product with this id exists" });
  }

  const product = {
    id: String(id),
    name,
    price: Number(price),
    category,
  };
  products.push(product);
  res.status(201).json({ product });
});

// Admin / seller: update product
router.put("/:id", requireAuth, requireRole("admin", "seller"), (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  Object.assign(product, req.body);
  res.json({ product });
});

// Admin / seller: delete product
router.delete(
  "/:id",
  requireAuth,
  requireRole("admin", "seller"),
  (req, res) => {
    const idx = products.findIndex((p) => p.id === String(req.params.id));
    if (idx === -1) {
      return res.status(404).json({ message: "Product not found" });
    }
    const [removed] = products.splice(idx, 1);
    res.json({ product: removed });
  }
);

export default router;

