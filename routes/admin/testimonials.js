import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// --- SETUP UPLOAD ---
const uploadDir = path.join("uploads", "testimonials");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// --- ROUTES ---

// 🌍 GET ALL TESTIMONIALS (Public)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM testimonials ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 ADD TESTIMONIAL (Admin Only)
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { author, company, text } = req.body;
    const imagePath = req.file ? `/uploads/testimonials/${req.file.filename}` : null;

    await db.query("INSERT INTO testimonials (author, company, text, image) VALUES (?, ?, ?, ?)", 
      [author, company, text, imagePath]);
      
    res.json({ message: "Testimonial added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 UPDATE TESTIMONIAL (Admin Only) - ✅ NEW
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { author, company, text } = req.body;

    // Check existing
    const [existing] = await db.query("SELECT * FROM testimonials WHERE id = ?", [id]);
    if (existing.length === 0) return res.status(404).json({ message: "Not found" });

    let imagePath = existing[0].image;

    // If new image uploaded
    if (req.file) {
      imagePath = `/uploads/testimonials/${req.file.filename}`;
      // Delete old image
      if (existing[0].image) {
        const oldPath = path.join(".", existing[0].image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }

    await db.query("UPDATE testimonials SET author=?, company=?, text=?, image=? WHERE id=?", 
      [author, company, text, imagePath, id]);

    res.json({ message: "Testimonial updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 DELETE TESTIMONIAL (Admin Only)
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get image to delete
    const [rows] = await db.query("SELECT image FROM testimonials WHERE id = ?", [id]);
    if (rows.length > 0 && rows[0].image) {
      const filePath = path.join(".", rows[0].image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await db.query("DELETE FROM testimonials WHERE id = ?", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;