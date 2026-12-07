const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// ==========================
// Dashboard Summary
// ==========================
router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    adminController.getDashboard
);

module.exports = router;