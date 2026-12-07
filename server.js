const express = require("express");
require("dotenv").config();

// Database Connection
require("./config/db");

// Security Packages
const helmet = require("helmet");
const cors = require("cors");

// Middlewares
const rateLimiter = require("./middlewares/rateLimiter");
const errorHandler = require("./middlewares/errorHandler");

// Routes
const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// ==========================
// Security Middlewares
// ==========================

// Secure HTTP Headers
app.use(
    helmet({
        crossOriginResourcePolicy: false,
    })
);

// Enable CORS
app.use(
    cors({
        origin: "http://localhost:5173", // React (Vite)
        credentials: true
    })
);

// Prevent API Abuse
app.use(rateLimiter);

// ==========================
// Body Parser
// ==========================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================
// Static Files
// ==========================

app.use("/uploads", express.static("uploads"));

// ==========================
// API Routes
// ==========================

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/admin", adminRoutes);

// ==========================
// Home Route
// ==========================

app.get("/", (req, res) => {
    res.send("E-commerce Backend Running...");
});

// ==========================
// 404 Route Handler
// ==========================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// ==========================
// Global Error Handler
// ==========================

app.use(errorHandler);

// ==========================
// Start Server
// ==========================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});