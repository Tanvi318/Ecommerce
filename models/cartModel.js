const db = require("../config/db");

// Check if product already exists in cart
const getCartItem = (user_id, product_id) => {
    return db.promise().query(
        "SELECT * FROM cart WHERE user_id = ? AND product_id = ?",
        [user_id, product_id]
    );
};

// Add new item to cart
const addToCart = (user_id, product_id, quantity) => {
    return db.promise().query(
        "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
        [user_id, product_id, quantity]
    );
};

// Update quantity
const updateQuantity = (id, quantity) => {
    return db.promise().query(
        "UPDATE cart SET quantity = ? WHERE id = ?",
        [quantity, id]
    );
};

// Get User Cart
const getUserCart = (user_id) => {
    return db.promise().query(
        `SELECT
            c.id,
            c.quantity,
            p.id AS product_id,
            p.product_name,
            p.description,
            p.points_required,
            p.image,
            (c.quantity * p.points_required) AS total_points
        FROM cart c
        INNER JOIN products p
        ON c.product_id = p.id
        WHERE c.user_id = ?`,
        [user_id]
    );
};

// Get Cart Total Points
const getCartTotal = (user_id) => {
    return db.promise().query(
        `SELECT
            SUM(c.quantity * p.points_required) AS grand_total
        FROM cart c
        INNER JOIN products p
        ON c.product_id = p.id
        WHERE c.user_id = ?`,
        [user_id]
    );
};

// Update Cart Quantity
const updateCartQuantity = (id, quantity) => {
    return db.promise().query(
        "UPDATE cart SET quantity = ? WHERE id = ?",
        [quantity, id]
    );
};

// Get Cart Item By ID
const getCartById = (id) => {
    return db.promise().query(
        "SELECT * FROM cart WHERE id = ?",
        [id]
    );
};

// Delete Cart Item
const deleteCartItem = (id) => {
    return db.promise().query(
        "DELETE FROM cart WHERE id = ?",
        [id]
    );
};

// Get Cart for Checkout
const getCartForCheckout = (user_id, connection) => {
    return connection.query(
        `SELECT
            c.product_id,
            c.quantity,
            p.points_required,
            p.stock
        FROM cart c
        INNER JOIN products p
        ON c.product_id = p.id
        WHERE c.user_id = ?`,
        [user_id]
    );
};

// Clear User Cart
const clearCart = (user_id, connection) => {
    return connection.query(
        "DELETE FROM cart WHERE user_id = ?",
        [user_id]
    );
};
module.exports = {
    getCartItem,
    addToCart,
    updateQuantity,
    getUserCart,
    getCartTotal,
    updateCartQuantity,
    getCartById,
    deleteCartItem,
    getCartForCheckout,
    clearCart
};