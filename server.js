import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

// Load environment variables at the very top
dotenv.config();

// Database connection
import db from "./config/db.js";

// --- ROUTES ---
import authRoutes from "./routes/auth.js"; 
import aboutRoutes from "./routes/admin/about_info.js"; 
import projectRoutes from "./routes/admin/projects.js";
import serviceRoutes from "./routes/admin/services.js";
import teamRoutes from "./routes/admin/team.js"; 
import testimonialRoutes from "./routes/admin/testimonials.js";
import missionRoutes from "./routes/admin/mission_vision.js";
import partnerRoutes from "./routes/admin/partners.js";

// Contact Routes
import contactSubRoutes from "./routes/admin/contact_submissions.js"; 
import publicContactRoutes from "./routes/public/contact.js";          

// App Config
const app = express();

// Render requires the app to bind to 0.0.0.0 and uses process.env.PORT
const PORT = process.env.PORT || 5000;

// Directories setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirs = [
  "uploads", 
  "uploads/about", 
  "uploads/projects", 
  "uploads/services", 
  "uploads/team", 
  "uploads/testimonials", 
  "uploads/partners"
];

uploadDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
// Serve static files from the uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- API ROUTES ---
app.use("/api/auth", authRoutes);
app.use("/api/admin/contact-submissions", contactSubRoutes);
app.use("/api/projects", projectRoutes); 
app.use("/api/admin/projects", projectRoutes); 
app.use("/api/services", serviceRoutes);
app.use("/api/admin/services", serviceRoutes); 
app.use("/api/about-info", aboutRoutes); 
app.use("/api/team", teamRoutes);
app.use("/api/admin/team", teamRoutes);          
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/admin/testimonials", testimonialRoutes); 
app.use("/api/mission-vision", missionRoutes); 
app.use("/api/admin/mission-vision", missionRoutes); 
app.use("/api/partners", partnerRoutes);
app.use("/api/admin/partners", partnerRoutes); 
app.use("/api/contact", publicContactRoutes); 

// Root Route
app.get("/", (req, res) => {
  res.send("BushTechs API is Running...");
});

// --- SERVER START LOGIC (Crucial for Render) ---
// This part actually starts the server listening on the port
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is live on port ${PORT}`);
  console.log(`📁 Static files being served from: ${path.join(__dirname, "uploads")}`);
});

// Export app for compatibility with Vercel or Testing
export default app;
