import express from "express";
import multer from "multer";
import path from "path";
import db from "../config/db.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// 🖼 Configure file upload for team member photos
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/team/");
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

// ➤ Get all team members (public)
router.get("/", async (req, res) => {
  try {
    // Assuming you might want to order by a specific 'order' column or ID
    const [rows] = await db.query("SELECT * FROM team_members ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Get team error:", err);
    res.status(500).json({ message: "Failed to fetch team members" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// ➕ Add new team member
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, role, linkedin_url, twitter_url } = req.body;
    const imagePath = req.file ? `/uploads/team/${req.file.filename}` : null;

    const [result] = await db.query(
      "INSERT INTO team_members (name, role, image, linkedin_url, twitter_url) VALUES (?, ?, ?, ?, ?)",
      [name, role, imagePath, linkedin_url, twitter_url]
    );

    res.json({ id: result.insertId, name, role, image: imagePath });
  } catch (err) {
    console.error("❌ Add team member error:", err);
    res.status(500).json({ message: "Failed to add team member" });
  }
});

// ✏️ Update existing team member
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, role, linkedin_url, twitter_url } = req.body;
    let query, params;

    if (req.file) {
      const imagePath = `/uploads/team/${req.file.filename}`;
      query = "UPDATE team_members SET name = ?, role = ?, image = ?, linkedin_url = ?, twitter_url = ? WHERE id = ?";
      params = [name, role, imagePath, linkedin_url, twitter_url, req.params.id];
    } else {
      query = "UPDATE team_members SET name = ?, role = ?, linkedin_url = ?, twitter_url = ? WHERE id = ?";
      params = [name, role, linkedin_url, twitter_url, req.params.id];
    }

    await db.query(query, params);
    res.json({ message: "Team member updated successfully" });
  } catch (err) {
    console.error("❌ Update team member error:", err);
    res.status(500).json({ message: "Failed to update team member" });
  }
});

// 🗑 Delete team member
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM team_members WHERE id = ?", [req.params.id]);
    res.json({ message: "Team member deleted successfully" });
  } catch (err) {
    console.error("❌ Delete team member error:", err);
    res.status(500).json({ message: "Failed to delete team member" });
  }
});

export default router;