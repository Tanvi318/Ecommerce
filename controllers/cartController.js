const cartModel = require("../models/cartModel");
const productModel = require("../models/productModel");

// ==========================
// Add To Cart
// ==========================
const addToCart = async (req, res) => {
    try {

        const user_id = req.user.id;
        const { product_id, quantity } = req.body;

        if (!product_id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        const qty = quantity || 1;

        // Check if already exists
        const [rows] = await cartModel.getCartItem(user_id, product_id);

        if (rows.length > 0) {

            const cartItem = rows[0];
            const newQuantity = cartItem.quantity + qty;

            await cartModel.updateQuantity(cartItem.id, newQuantity);

            return res.status(200).json({
                success: true,
                message: "Cart updated successfully"
            });
        }

        await cartModel.addToCart(user_id, product_id, qty);

        res.status(201).json({
            success: true,
            message: "Product added to cart"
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
// Get User Cart
// ==========================
const getUserCart = async (req, res) => {
    try {

        const user_id = req.user.id;

        const [cartItems] = await cartModel.getUserCart(user_id);
        const [total] = await cartModel.getCartTotal(user_id);

        res.status(200).json({
            success: true,
            count: cartItems.reduce(
                (total, item) => total + item.quantity,
                0
            ),
            grand_total: total[0].grand_total || 0,
            data: cartItems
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
// Update Cart
// ==========================
const updateCart = async (req, res) => {
    try {

        const user_id = req.user.id;
        const { id } = req.params;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        // Check if cart item exists
        const [cartRows] = await cartModel.getCartById(id);

        if (cartRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        // Security Check
        if (cartRows[0].user_id !== user_id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const productId = cartRows[0].product_id;

        // Check Product Stock
        const [stockRows] = await productModel.getProductStock(productId);

        const availableStock = stockRows[0].stock;

        if (quantity > availableStock) {
            return res.status(400).json({
                success: false,
                message: `Only ${availableStock} items available in stock`
            });
        }

        await cartModel.updateQuantity(id, quantity);

        res.status(200).json({
            success: true,
            message: "Cart updated successfully"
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
// Delete Cart Item
// ==========================
const deleteCartItem = async (req, res) => {
    try {

        const user_id = req.user.id;
        const { id } = req.params;

        const [rows] = await cartModel.getCartById(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        // Security Check
        if (rows[0].user_id !== user_id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        await cartModel.deleteCartItem(id);

        res.status(200).json({
            success: true,
            message: "Item removed from cart successfully"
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
    addToCart,
    getUserCart,
    updateCart,
    deleteCartItem
};