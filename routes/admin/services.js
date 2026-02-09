import express from "express";
import multer from "multer";
import path from "path";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// Configure Multer for Image Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/services/"),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

/* ===========================
   🌍 Public Routes
=========================== */

// GET all services
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM services ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching services:", err);
    res.status(500).json({ message: "Server error fetching services" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// POST new service
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) return res.status(400).json({ message: "Title and Description required" });

    const imagePath = req.file ? `/uploads/services/${req.file.filename}` : null;

    const [result] = await db.query(
      "INSERT INTO services (title, description, image_url) VALUES (?, ?, ?)",
      [title, description, imagePath]
    );

    res.json({ id: result.insertId, title, description, image_url: imagePath });
  } catch (err) {
    console.error("❌ Error creating service:", err);
    res.status(500).json({ message: "Server error saving service" });
  }
});

// DELETE service
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM services WHERE id = ?", [req.params.id]);
    res.json({ message: "Service deleted" });
  } catch (err) {
    console.error("❌ Error deleting service:", err);
    res.status(500).json({ message: "Server error deleting service" });
  }
});

export default router;