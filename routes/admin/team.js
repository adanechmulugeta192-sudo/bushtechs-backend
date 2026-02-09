import express from "express";
import multer from "multer";
import path from "path";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// 🖼 Configure file upload for team images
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

// ✅ GET all team members
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM team_members ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Get team error:", err.message);
    res.status(500).json({ message: "Failed to fetch team members" });
  }
});

/* ===========================
   🔐 Admin Protected Routes
=========================== */

// ✅ POST new team member
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, role, linkedin_url, twitter_url } = req.body;
    
    // Handle image path
    const imagePath = req.file ? `/uploads/team/${req.file.filename}` : null;

    const [result] = await db.query(
      "INSERT INTO team_members (name, role, image, linkedin_url, twitter_url) VALUES (?, ?, ?, ?, ?)",
      [name, role, imagePath, linkedin_url, twitter_url]
    );

    res.json({ id: result.insertId, name, role, image: imagePath });
  } catch (err) {
    console.error("❌ Add team member error:", err.message);
    res.status(500).json({ message: "Failed to add team member" });
  }
});

// ✅ PUT update team member
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, role, linkedin_url, twitter_url } = req.body;
    
    let query, params;

    if (req.file) {
      // Update with new image
      const imagePath = `/uploads/team/${req.file.filename}`;
      query = "UPDATE team_members SET name = ?, role = ?, image = ?, linkedin_url = ?, twitter_url = ? WHERE id = ?";
      params = [name, role, imagePath, linkedin_url, twitter_url, req.params.id];
    } else {
      // Update without changing image
      query = "UPDATE team_members SET name = ?, role = ?, linkedin_url = ?, twitter_url = ? WHERE id = ?";
      params = [name, role, linkedin_url, twitter_url, req.params.id];
    }

    await db.query(query, params);
    res.json({ message: "Team member updated successfully" });
  } catch (err) {
    console.error("❌ Update team member error:", err.message);
    res.status(500).json({ message: "Failed to update team member" });
  }
});

// ✅ DELETE team member
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.query("DELETE FROM team_members WHERE id = ?", [req.params.id]);
    res.json({ message: "Team member deleted successfully" });
  } catch (err) {
    console.error("❌ Delete team member error:", err.message);
    res.status(500).json({ message: "Failed to delete team member" });
  }
});

export default router;