import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

// Database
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
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Directories
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirs = ["uploads", "uploads/about", "uploads/projects", "uploads/services", "uploads/team", "uploads/testimonials", "uploads/partners"];
uploadDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
});

// Middleware
app.use(cors());
app.use(express.json());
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

app.get("/", (req, res) => res.send("API Running"));

// --- VERCEL & LOCAL DEV CONFIG ---

// ... existing code ...

app.get("/", (req, res) => res.send("API Running"));

// Add this at the end
export default app;