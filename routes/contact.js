import express from "express";
import db from "../config/db.js";
import auth from "../middleware/auth.js";

const router = express.Router();

/* ===========================
   🌍 Public Routes
=========================== */

// ➤ Submit a contact form message (Public)
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, service_type, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.status(400).json({ message: "Name, Email and Message are required" });
    }

    const [result] = await db.query(
      "INSERT INTO messages (name, email, phone, service_type, message) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, service_type, message]
    );

    res.status(201).json({ message: "Message sent successfully!", id: result.insertId });
  } catch (err) {
    console.error("❌ Contact submission error:", err);
    res.status(500).json({ message: "Failed to send message" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// ➤ Get all messages (Admin only)
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Get messages error:", err);
    res.status(500).json({ message: "Failed to fetch messages" });
  }
});

// 🗑 Delete a message
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM messages WHERE id = ?", [req.params.id]);
    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    console.error("❌ Delete message error:", err);
    res.status(500).json({ message: "Failed to delete message" });
  }
});

export default router;