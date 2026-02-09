import express from "express";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js"; // Keep this import for the PUT route

const router = express.Router();

/* ===========================
   🌍 PUBLIC ROUTE (Anyone can see this)
   ❌ DO NOT PUT 'auth' HERE
=========================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM mission_vision LIMIT 1");
    // Return data or empty object
    res.json(rows[0] || { 
      mission_title: "", 
      mission_desc: "", 
      vision_title: "", 
      vision_desc: "" 
    });
  } catch (err) {
    console.error("❌ Error fetching Mission/Vision:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ===========================
   🔐 ADMIN ROUTE (Only Logged in users)
   ✅ 'auth' IS REQUIRED HERE
=========================== */
router.put("/", auth, async (req, res) => {
  try {
    const { mission_title, mission_desc, vision_title, vision_desc } = req.body;
    
    // Check if row exists
    const [check] = await db.query("SELECT id FROM mission_vision LIMIT 1");

    if (check.length === 0) {
      // Insert
      await db.query(
        "INSERT INTO mission_vision (mission_title, mission_desc, vision_title, vision_desc) VALUES (?, ?, ?, ?)",
        [mission_title, mission_desc, vision_title, vision_desc]
      );
    } else {
      // Update
      await db.query(
        "UPDATE mission_vision SET mission_title=?, mission_desc=?, vision_title=?, vision_desc=? WHERE id=?",
        [mission_title, mission_desc, vision_title, vision_desc, check[0].id]
      );
    }

    res.json({ message: "Mission & Vision updated successfully" });

  } catch (err) {
    console.error("❌ Error updating Mission/Vision:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;