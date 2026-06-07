require("dotenv").config();
const express = require("express");
const cors = require("cors");

const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// DB Connection
const db = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Serve Static Frontend Assets
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);

// SPA Client-Side Routing Fallback (Must be last)
app.get("/*splat", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

db.getConnection()
    .then(conn => {
        console.log("✅ MySQL Connected");
        conn.release();
    })
    .catch(err => {
        console.error("❌ MySQL Error:", err.message);
    });

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});