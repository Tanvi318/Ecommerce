const express = require("express");

const router = express.Router();

const wishlistController = require("../controllers/wishlistController");
const authMiddleware = require("../middlewares/authMiddleware");

// ==========================
// Add to Wishlist
// ==========================
router.post(
    "/",
    authMiddleware,
    wishlistController.addToWishlist
);

// ==========================
// Get User Wishlist
// ==========================
router.get(
    "/",
    authMiddleware,
    wishlistController.getUserWishlist
);

// ==========================
// Remove Wishlist Item
// ==========================


router.delete(
    "/product/:product_id",
    authMiddleware,
    wishlistController.removeFromWishlist
);

module.exports = router;