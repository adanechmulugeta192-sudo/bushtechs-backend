import express from "express";
import db from "../../config/db.js"; // This imports your MySQL connection

const router = express.Router();

// @route   GET /api/about-info
// @desc    Fetch data from SQL 'about_info' table
router.get("/", async (req, res) => {
  try {
    // 1. Run SQL Query
    const [rows] = await db.query("SELECT * FROM about_info LIMIT 1");
    
    // 2. Handle Empty Data
    if (!rows || rows.length === 0) {
      return res.json({
        content: { sectionTitle: "", mainHeadline: "", subHeadline: "", description: "" },
        stats: { engineers: "0", customers: "0", projects: "0", established: "2025" }
      });
    }

    const data = rows[0];

    // 3. Map SQL Columns -> React State Names
    const formattedData = {
      content: {
        sectionTitle: data.section_tag || "",
        mainHeadline: data.title || "",
        subHeadline: data.sub_headline || "",
        description: data.description || "",
      },
      stats: {
        engineers: data.stat_engineers || "0",
        customers: data.stat_customers || "0",
        projects: data.stat_projects || "0",
        established: data.stat_year || "2025",
      }
    };

    res.json(formattedData);

  } catch (err) {
    console.error("Error fetching about info:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   PUT /api/about-info
// @desc    Update SQL 'about_info' table
router.put("/", async (req, res) => {
  const { content, stats } = req.body;

  // Prepare values for SQL
  const sqlValues = [
    content.sectionTitle,
    content.mainHeadline,
    content.subHeadline,
    content.description,
    stats.engineers,
    stats.customers,
    stats.projects,
    stats.established
  ];

  try {
    // 1. Check if row exists (ID=1)
    const [rows] = await db.query("SELECT id FROM about_info WHERE id = 1");

    if (rows.length > 0) {
      // 2. UPDATE existing row
      const updateQuery = `
        UPDATE about_info 
        SET section_tag=?, title=?, sub_headline=?, description=?, 
            stat_engineers=?, stat_customers=?, stat_projects=?, stat_year=?
        WHERE id = 1
      `;
      await db.query(updateQuery, sqlValues);
      res.json({ message: "Updated successfully" });

    } else {
      // 3. INSERT new row (if table is empty)
      const insertQuery = `
        INSERT INTO about_info 
        (section_tag, title, sub_headline, description, stat_engineers, stat_customers, stat_projects, stat_year)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      await db.query(insertQuery, sqlValues);
      res.json({ message: "Created successfully" });
    }

  } catch (err) {
    console.error("Error updating about info:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;