import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure upload directory exists
const uploadDir = path.join(__dirname, "../../uploads/projects");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

/* ===========================
   🌍 Public Routes
=========================== */

// ✅ GET all projects (Public - No Auth required to view)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM projects ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching projects:", err);
    res.status(500).json({ message: "Server error while fetching projects" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// ✅ POST new project
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, category, description, location, status, year, link } = req.body;

    if (!title || !description)
      return res.status(400).json({ message: "Title and description required." });

    let imagePath = null;
    if (req.file) {
      // Store relative path
      imagePath = `/uploads/projects/${req.file.filename}`;
    }

    const [result] = await db.query(
      `INSERT INTO projects 
      (title, category, description, location, status, year, link, image) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, category, description, location, status, year, link, imagePath]
    );

    res.json({
      id: result.insertId,
      title,
      category,
      image: imagePath
    });
  } catch (err) {
    console.error("🔥 Error creating project:", err);
    res.status(500).json({ message: "Server error while saving project" });
  }
});

// ✅ PUT update project
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, category, description, location, status, year, link } = req.body;
    let imagePath = null;

    if (req.file) {
      imagePath = `/uploads/projects/${req.file.filename}`;
    }

    let query = "";
    let params = [];

    if (imagePath) {
      query = `UPDATE projects SET 
        title=?, category=?, description=?, location=?, status=?, year=?, link=?, image=? 
        WHERE id=?`;
      params = [title, category, description, location, status, year, link, imagePath, req.params.id];
    } else {
      query = `UPDATE projects SET 
        title=?, category=?, description=?, location=?, status=?, year=?, link=? 
        WHERE id=?`;
      params = [title, category, description, location, status, year, link, req.params.id];
    }

    await db.query(query, params);
    const [rows] = await db.query("SELECT * FROM projects WHERE id=?", [req.params.id]);
    res.json(rows[0]);

  } catch (err) {
    console.error("❌ Error updating project:", err);
    res.status(500).json({ message: "Server error while updating project" });
  }
});

// ✅ DELETE project
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM projects WHERE id=?", [req.params.id]);
    res.json({ message: "✅ Deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting project:", err);
    res.status(500).json({ message: "Server error while deleting project" });
  }
});

export default router;