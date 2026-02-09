import React, { useState, useEffect, useRef } from "react";
import { Bell, Upload } from "lucide-react";

// ✅ 1. DEFAULT FALLBACK IMAGE
import defaultAvatar from "../../assets/bushadmin.jpg"; 

export default function AdminHeader() {
  // Store user data in state so the UI updates immediately when you change it
  const [user, setUser] = useState({ username: "Admin", avatar: "" });
  
  // Create a reference to the hidden file input
  const fileInputRef = useRef(null);

  // ✅ 2. LOAD USER DATA ON MOUNT
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || { username: "Admin" };
    setUser(storedUser);
  }, []);

  // ✅ 3. HANDLE FILE UPLOAD
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      
      // When the file is read, this function runs
      reader.onloadend = () => {
        const base64Image = reader.result; // The image converted to a string

        // Update State (UI)
        const updatedUser = { ...user, avatar: base64Image };
        setUser(updatedUser);

        // Update LocalStorage (Database)
        localStorage.setItem("user", JSON.stringify(updatedUser));
      };

      // Read the file as a Data URL (Base64)
      reader.readAsDataURL(file);
    }
  };

  // Trigger the hidden file input click
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  // Determine which photo to show
  const profilePhoto = user.avatar || defaultAvatar;

  const styles = {
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "var(--card-bg, rgba(20, 20, 30, 0.6))",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    },
    welcome: {
      display: "flex",
      flexDirection: "column",
    },
    title: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#fff",
      fontFamily: "'Orbitron', sans-serif",
      margin: 0,
    },
    subtitle: {
      fontSize: "0.85rem",
      color: "#94a3b8",
    },
    actions: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    iconBtn: {
      background: "rgba(255,255,255,0.05)",
      border: "none",
      borderRadius: "50%",
      width: "40px", height: "40px",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff",
      cursor: "pointer",
      position: "relative",
      transition: "0.3s",
    },
    profile: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "6px 15px 6px 6px",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "40px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      cursor: "pointer",
      position: "relative", // Needed for hover effect
    },
    avatar: {
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #d900ff",
    },
    badge: {
      position: "absolute", top: "10px", right: "10px",
      width: "8px", height: "8px", background: "#ff4d4d", borderRadius: "50%",
      border: "1px solid #000"
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.welcome}>
        <h2 style={styles.title}>Dashboard</h2>
        <span style={styles.subtitle}>Welcome back, {user.username}</span>
      </div>

      <div style={styles.actions}>
        <button style={styles.iconBtn}>
          <Bell size={20} />
          <span style={styles.badge}></span>
        </button>

        {/* ✅ 4. CLICKABLE PROFILE AREA */}
        <div 
          style={styles.profile} 
          onClick={triggerFileInput} 
          title="Click to change photo"
        >
          <img 
            src={profilePhoto} 
            alt="Profile" 
            style={styles.avatar} 
            onError={(e) => { e.target.src = defaultAvatar; }}
          />
          
          <span style={{color: "white", fontSize: "0.9rem", fontWeight: "500"}}>
            {user.username}
          </span>

          {/* ✅ 5. HIDDEN INPUT FOR FILE UPLOAD */}
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            style={{ display: "none" }} 
            onChange={handleImageUpload} 
          />
        </div>
      </div>
    </header>
  );
}