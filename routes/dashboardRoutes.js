const express = require("express");

const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// ==========================
// Admin Dashboard
// ==========================
router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    dashboardController.getDashboard
);

router.get(
    "/recent-orders",
    authMiddleware,
    adminMiddleware,
    dashboardController.getRecentOrders
);

// ==========================
// Low Stock Products
// ==========================
router.get(
    "/low-stock",
    authMiddleware,
    adminMiddleware,
    dashboardController.getLowStockProducts
);

// ==========================
// Recent Users
// ==========================
router.get(
    "/recent-users",
    authMiddleware,
    adminMiddleware,
    dashboardController.getRecentUsers
);

// ==========================
// Orders This Month
// ==========================
router.get(
    "/orders-this-month",
    authMiddleware,
    adminMiddleware,
    dashboardController.getOrdersThisMonth
);

// ==========================
// New Users This Month
// ==========================
router.get(
    "/new-users-this-month",
    authMiddleware,
    adminMiddleware,
    dashboardController.getNewUsersThisMonth
);

// ==========================
// Points Redeemed This Month
// ==========================
router.get(
    "/points-this-month",
    authMiddleware,
    adminMiddleware,
    dashboardController.getPointsThisMonth
);

// ==========================
// Monthly Orders Trend
// ==========================
router.get(
    "/monthly-orders",
    authMiddleware,
    adminMiddleware,
    dashboardController.getMonthlyOrders
);

// ==========================
// Monthly User Registrations
// ==========================
router.get(
    "/monthly-users",
    authMiddleware,
    adminMiddleware,
    dashboardController.getMonthlyUsers
);

// ==========================
// Top Categories
// ==========================
router.get(
    "/top-categories",
    authMiddleware,
    adminMiddleware,
    dashboardController.getTopCategories
);

// ==========================
// Top Redeemed Products
// ==========================

router.get(
    "/top-redeemed-products",
    authMiddleware,
    adminMiddleware,
    dashboardController.getTopRedeemedProducts
);

// ==========================
// Top Users
// ==========================
router.get(
    "/top-users",
    authMiddleware,
    adminMiddleware,
    dashboardController.getTopUsers
);

router.get(
    "/order-status",
    authMiddleware,
    adminMiddleware,
    dashboardController.getOrderStatus
);


module.exports = router;