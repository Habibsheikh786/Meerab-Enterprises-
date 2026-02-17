import express from "express";
import Contact from "../models/contact.js";
const router = express.Router();

// POST: Save contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMessage = new Contact({ name, email, message });
    await newMessage.save();
    res.status(200).json({ success: true, msg: "Message received!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET: Admin fetch all messages
router.get("/", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

