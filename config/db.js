import mysql from "mysql2/promise";
import dotenv from "dotenv";

// Load environment variables from .env (for local dev)
dotenv.config();

const db = mysql.createPool({
  // Vercel will use the dashboard variables; Local will use .env or defaults
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "bushtechs_db",
  port: process.env.DB_PORT || 3306,
  
  // REQUIRED FOR AIVEN & CLOUD HOSTS:
  ssl: {
    // This allows the connection to be encrypted without needing a physical CA file
    rejectUnauthorized: false 
  },
  
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Check connection on startup
(async () => {
  try {
    const connection = await db.getConnection();
    console.log("✅ Connected to MySQL Database (Aiven/Vercel) successfully!");
    connection.release();
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    console.log("💡 Tip: Ensure Vercel Environment Variables match your Aiven credentials.");
  }
})();

export default db;