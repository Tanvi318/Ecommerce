const db = require("../config/db");

// Add to Wishlist
const addToWishlist = (user_id, product_id) => {
    return db.promise().query(
        `INSERT INTO wishlist (user_id, product_id)
         VALUES (?, ?)`,
        [user_id, product_id]
    );
};

// Check if product already exists
const getWishlistItem = (user_id, product_id) => {
    return db.promise().query(
        `SELECT *
         FROM wishlist
         WHERE user_id = ? AND product_id = ?`,
        [user_id, product_id]
    );
};

// Get user's wishlist
const getUserWishlist = (user_id) => {
    return db.promise().query(
        `SELECT
            w.id,
            p.id AS product_id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM wishlist w
        INNER JOIN products p
            ON w.product_id = p.id
        INNER JOIN categories c
            ON p.category_id = c.id
        WHERE w.user_id = ?
        ORDER BY w.id DESC`,
        [user_id]
    );
};

// Get wishlist item by id
const getWishlistById = (id) => {
    return db.promise().query(
        `SELECT *
         FROM wishlist
         WHERE id = ?`,
        [id]
    );
};

// Remove from wishlist
const deleteWishlistItem = (id) => {
    return db.promise().query(
        `DELETE FROM wishlist
         WHERE id = ?`,
        [id]
    );
};

// Remove from Wishlist
const removeFromWishlist = (user_id, product_id) => {

    return db.promise().query(
        `DELETE FROM wishlist
         WHERE user_id = ?
         AND product_id = ?`,
        [user_id, product_id]
    );

};
module.exports = {
    addToWishlist,
    getWishlistItem,
    getUserWishlist,
    getWishlistById,
    deleteWishlistItem,
    removeFromWishlist
};