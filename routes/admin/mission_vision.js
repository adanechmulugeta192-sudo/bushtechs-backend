import express from "express";
import db from "../../config/db.js";
import auth from "../../middleware/auth.js"; // Import auth middleware

const router = express.Router();

/* ===========================
   🌍 PUBLIC ROUTE - GET
   ❌ NO 'auth' middleware here!
   This allows the frontend to fetch data without logging in.
=========================== */
router.get("/", async (req, res) => {
  try {
    // Fetch the first row
    const [rows] = await db.query("SELECT * FROM mission_vision LIMIT 1");
    
    // Return the data, or default empty strings if database is empty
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
   🔐 ADMIN ROUTE - PUT
   ✅ Keep 'auth' here!
   Only logged-in admins can update the data.
=========================== */
router.put("/", auth, async (req, res) => {
  try {
    const { mission_title, mission_desc, vision_title, vision_desc } = req.body;
    
    // Check if a row exists
    const [check] = await db.query("SELECT id FROM mission_vision LIMIT 1");

    if (check.length === 0) {
      // INSERT (First time)
      const query = `INSERT INTO mission_vision (mission_title, mission_desc, vision_title, vision_desc) VALUES (?, ?, ?, ?)`;
      await db.query(query, [mission_title, mission_desc, vision_title, vision_desc]);
    } else {
      // UPDATE (Existing)
      const query = `UPDATE mission_vision SET mission_title=?, mission_desc=?, vision_title=?, vision_desc=? WHERE id=?`;
      await db.query(query, [mission_title, mission_desc, vision_title, vision_desc, check[0].id]);
    }

    res.json({ message: "Mission & Vision updated successfully" });

  } catch (err) {
    console.error("❌ Error updating Mission/Vision:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;