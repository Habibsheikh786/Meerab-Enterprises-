import express from "express";
import Traffic from "../models/Traffic.js";
const router = express.Router();

// Record visit
router.post("/", async (req, res) => {
  try {
    const { ip, page } = req.body;
    const visit = new Traffic({ ip, page });
    await visit.save();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all visits
router.get("/", async (req, res) => {
  try {
    const visits = await Traffic.find().sort({ visitTime: -1 });
    res.json(visits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
