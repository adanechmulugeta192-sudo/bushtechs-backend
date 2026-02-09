import bcrypt from "bcryptjs";
import db from "./config/db.js";

const createAdmin = async () => {
  const username = "admin";
  const password = "123456"; // <--- This is your password

  try {
    // 1. Generate Hash
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 2. Delete old admin (if exists)
    await db.query("DELETE FROM users WHERE username = ?", [username]);

    // 3. Insert new admin
    await db.query(
      "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
      [username, hashedPassword, "admin"]
    );

    console.log("✅ Admin user created successfully!");
    console.log(`👤 Username: ${username}`);
    console.log(`🔑 Password: ${password}`);
    process.exit();
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();