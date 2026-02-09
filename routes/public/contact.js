import express from "express";
import nodemailer from "nodemailer";
import db from "../../config/db.js";

const router = express.Router();

// --- 1. CONFIGURE EMAIL SERVICE ---
// ⚠️ MAKE SURE YOU GENERATE AN APP PASSWORD:
// Go to Google Account -> Security -> 2-Step Verification -> App Passwords
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "bushgraphics824@gmail.com",
    // Paste your 16-character App Password inside the quotes below
    pass: "xxxx xxxx xxxx xxxx" 
  },
});

// --- 2. HANDLE CONTACT SUBMISSION ---
router.post("/", async (req, res) => {
  const { name, email, phone, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, Email, and Message are required." });
  }

  try {
    // A. SAVE TO DATABASE (This works!)
    const sql = `
      INSERT INTO contact_submissions (name, email, phone, service, message, created_at) 
      VALUES (?, ?, ?, ?, ?, NOW())
    `;
    
    // Default service to "General" if empty
    const serviceType = service || "General";
    
    await db.execute(sql, [name, email, phone, serviceType, message]);

    // B. SEND EMAIL (Wrapped in a try/catch so it doesn't crash the app)
    try {
      const mailOptions = {
        from: `"BushTechs Website" <bushtechs824@gmail.com>`,
        to: "bushtechs824@gmail.com",
        replyTo: email,
        subject: `🚀 New Project Inquiry: ${serviceType}`,
        html: `
          <h3>New Customer Application</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Service:</strong> ${serviceType}</p>
          <br/>
          <p><strong>Message:</strong></p>
          <p style="background: #f3f4f6; padding: 10px; border-left: 4px solid #6a00ff;">${message}</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log("✅ Email sent successfully.");

    } catch (emailError) {
      // If email fails, we Log it, but we DO NOT stop the success message to the user.
      console.error("⚠️ Database saved, but Email failed:", emailError.message);
      console.error("Check your Gmail App Password in routes/public/contact.js");
    }

    // C. RETURN SUCCESS TO FRONTEND
    return res.status(201).json({ message: "Application submitted successfully!" });

  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ error: "Server error processing request." });
  }
});

export default router;