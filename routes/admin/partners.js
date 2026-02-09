import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// --- 1. SETUP IMAGE UPLOAD ---
const uploadDir = path.join("uploads", "partners");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// --- 2. ROUTES ---

// 🌍 GET ALL PARTNERS (Public)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM partners ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching partners:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 ADD PARTNER (Admin Only)
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { name } = req.body;
    const imagePath = req.file ? `/uploads/partners/${req.file.filename}` : null;

    if (!imagePath) {
      return res.status(400).json({ message: "Image is required" });
    }

    await db.query("INSERT INTO partners (name, logo) VALUES (?, ?)", [name, imagePath]);
    res.json({ message: "Partner added successfully" });
  } catch (err) {
    console.error("Error adding partner:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 UPDATE PARTNER (Admin Only) - ✅ NEW ADDITION
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    
    // Check if partner exists
    const [existing] = await db.query("SELECT * FROM partners WHERE id = ?", [id]);
    if (existing.length === 0) return res.status(404).json({ message: "Partner not found" });

    let imagePath = existing[0].logo; // Keep old image by default

    // If a new file is uploaded
    if (req.file) {
      imagePath = `/uploads/partners/${req.file.filename}`;

      // Optional: Delete the old file from server to save space
      const oldPath = path.join(".", existing[0].logo);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    await db.query("UPDATE partners SET name=?, logo=? WHERE id=?", [name, imagePath, id]);
    res.json({ message: "Partner updated successfully" });

  } catch (err) {
    console.error("Error updating partner:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔐 DELETE PARTNER (Admin Only)
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get image path before deleting row
    const [rows] = await db.query("SELECT logo FROM partners WHERE id = ?", [id]);
    
    if (rows.length > 0) {
      const filePath = path.join(".", rows[0].logo);
      // Delete file if exists
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await db.query("DELETE FROM partners WHERE id = ?", [id]);
    res.json({ message: "Partner deleted" });
  } catch (err) {
    console.error("Error deleting partner:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;