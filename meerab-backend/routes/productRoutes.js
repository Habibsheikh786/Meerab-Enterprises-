import express from "express";
import Product from "../models/product.js";

const router = express.Router();

// ✅ Add a new product (Admin use)
router.post("/", async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;
    const product = new Product({ name, price, description, image, category });
    await product.save();
    res.status(201).json({ success: true, msg: "Product added successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, msg: error.message });
  }
});

// ✅ Get all products (For frontend or admin view)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ success: false, msg: error.message });
  }
});

// ✅ Delete a product (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: "Product deleted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, msg: error.message });
  }
});

export default router;

