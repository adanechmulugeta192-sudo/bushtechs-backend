import express from "express";
import multer from "multer";
import path from "path";
import db from "../config/db.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// 🖼 Configure file upload for client avatars/logos
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/testimonials/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/* ===========================
   🌍 Public Routes
=========================== */

// ➤ Get all testimonials
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM testimonials ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Get testimonials error:", err);
    res.status(500).json({ message: "Failed to fetch testimonials" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// ➕ Add new testimonial
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { author, company, text } = req.body;
    // Optional: if you want to allow uploading a user avatar
    const imagePath = req.file ? `/uploads/testimonials/${req.file.filename}` : null;

    const [result] = await db.query(
      "INSERT INTO testimonials (author, company, text, image) VALUES (?, ?, ?, ?)",
      [author, company, text, imagePath]
    );

    res.json({ id: result.insertId, author, company, text });
  } catch (err) {
    console.error("❌ Add testimonial error:", err);
    res.status(500).json({ message: "Failed to add testimonial" });
  }
});

// ✏️ Update testimonial
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { author, company, text } = req.body;
    let query, params;

    if (req.file) {
      const imagePath = `/uploads/testimonials/${req.file.filename}`;
      query = "UPDATE testimonials SET author = ?, company = ?, text = ?, image = ? WHERE id = ?";
      params = [author, company, text, imagePath, req.params.id];
    } else {
      query = "UPDATE testimonials SET author = ?, company = ?, text = ? WHERE id = ?";
      params = [author, company, text, req.params.id];
    }

    await db.query(query, params);
    res.json({ message: "Testimonial updated successfully" });
  } catch (err) {
    console.error("❌ Update testimonial error:", err);
    res.status(500).json({ message: "Failed to update testimonial" });
  }
});

// 🗑 Delete testimonial
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM testimonials WHERE id = ?", [req.params.id]);
    res.json({ message: "Testimonial deleted successfully" });
  } catch (err) {
    console.error("❌ Delete testimonial error:", err);
    res.status(500).json({ message: "Failed to delete testimonial" });
  }
});

export default router;