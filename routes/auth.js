import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import db from "../config/db.js";
import dotenv from "dotenv";
import multer from "multer"; // ✅ Import Multer
import path from "path";

dotenv.config();
const router = express.Router();

// --- MULTER CONFIGURATION (For Image Uploads) ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Files save to 'backend/uploads'
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});
const upload = multer({ storage: storage });

// 1. LOGIN ROUTE
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [users] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    if (users.length === 0) return res.status(400).json({ message: "Invalid Credentials" });

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    const payload = { user: { id: user.id, role: user.role } };
    
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "12h" }, (err, token) => {
      if (err) throw err;
      res.json({ 
        token,
        user: { 
          id: user.id, 
          name: user.username, 
          role: user.role,
          image: user.image || null 
        } 
      });
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// 2. CHANGE PASSWORD ROUTE
router.put("/change-password", async (req, res) => {
  const { userId, currentPassword, newPassword } = req.body;
  if (!userId || !currentPassword || !newPassword) return res.status(400).json({ error: "All fields required" });

  try {
    const [users] = await db.query("SELECT * FROM users WHERE id = ?", [userId]);
    if (users.length === 0) return res.status(404).json({ error: "User not found" });

    const user = users[0];
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect current password" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, userId]);
    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ 3. UPDATE PROFILE PICTURE ROUTE (NEW)
router.post("/update-picture", upload.single("image"), async (req, res) => {
  const { userId } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

  if (!userId || !imagePath) {
    return res.status(400).json({ error: "Image or User ID missing" });
  }

  try {
    // Update DB
    await db.query("UPDATE users SET image = ? WHERE id = ?", [imagePath, userId]);
    
    // Return new path to frontend
    res.json({ message: "Profile updated", image: imagePath });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;