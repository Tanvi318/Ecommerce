const wishlistModel = require("../models/wishlistModel");

// ==========================
// Add To Wishlist
// ==========================
const addToWishlist = async (req, res) => {
    try {

        const user_id = req.user.id;
        const { product_id } = req.body;

        if (!product_id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        // Check if already exists
        const [rows] = await wishlistModel.getWishlistItem(
            user_id,
            product_id
        );

        if (rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Product already in wishlist"
            });
        }

        await wishlistModel.addToWishlist(
            user_id,
            product_id
        );

        res.status(201).json({
            success: true,
            message: "Product added to wishlist"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// ==========================
// Get User Wishlist
// ==========================
const getUserWishlist = async (req, res) => {

    try {

        const user_id = req.user.id;

        const [rows] = await wishlistModel.getUserWishlist(user_id);

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// ==========================
// Remove Wishlist Item
// ==========================
const deleteWishlistItem = async (req, res) => {

    try {

        const user_id = req.user.id;
        const { id } = req.params;

        const [rows] = await wishlistModel.getWishlistById(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Wishlist item not found"
            });
        }

        // Security Check
        if (rows[0].user_id !== user_id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        await wishlistModel.deleteWishlistItem(id);

        res.status(200).json({
            success: true,
            message: "Item removed from wishlist"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

const removeFromWishlist = async (req, res) => {

    try {

        const user_id = req.user.id;
        const { product_id } = req.params;

        console.log("User:", user_id);
        console.log("Product:", product_id);

        const [result] = await wishlistModel.removeFromWishlist(
            user_id,
            product_id
        );

        console.log(result);

        res.status(200).json({
            success: true,
            message: "Removed from wishlist"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};
module.exports = {
    addToWishlist,
    getUserWishlist,
    deleteWishlistItem,
    removeFromWishlist
};