const express = require("express");

const router = express.Router();

const orderController = require("../controllers/orderController");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// ==========================
// User Routes
// ==========================

// Checkout
router.post(
    "/checkout",
    authMiddleware,
    orderController.checkout
);

// Order Details
router.get(
    "/details/:orderId",
    authMiddleware,
    orderController.getOrderDetails
);

// Order History (Logged-in User)
router.get(
    "/",
    authMiddleware,
    orderController.getOrderHistory
);

// ==========================
// Admin Routes
// ==========================

// Get All Orders
router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    orderController.getAllOrders
);

// Update Order Status
router.put(
    "/admin/status/:id",
    authMiddleware,
    adminMiddleware,
    orderController.updateOrderStatus
);

// Admin - Order Details
router.get(
    "/admin/details/:orderId",
    authMiddleware,
    adminMiddleware,
    orderController.getAdminOrderDetails
);
module.exports = router;