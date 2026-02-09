import express from "express";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// Get All Messages
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM contact_submissions ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Delete Message
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM contact_submissions WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;