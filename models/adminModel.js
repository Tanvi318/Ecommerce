const db = require("../config/db");

// Total Users
const getTotalUsers = () => {
    return db.promise().query(
        "SELECT COUNT(*) AS totalUsers FROM users"
    );
};

// Total Products
const getTotalProducts = () => {
    return db.promise().query(
        "SELECT COUNT(*) AS totalProducts FROM products"
    );
};

// Total Categories
const getTotalCategories = () => {
    return db.promise().query(
        "SELECT COUNT(*) AS totalCategories FROM categories"
    );
};

// Total Orders
const getTotalOrders = () => {
    return db.promise().query(
        "SELECT COUNT(*) AS totalOrders FROM orders"
    );
};

// Total Points Redeemed
const getTotalPointsRedeemed = () => {
    return db.promise().query(
        `SELECT IFNULL(SUM(total_points),0) AS totalPointsRedeemed
         FROM orders
         WHERE status = 'Delivered'`
    );
};

module.exports = {
    getTotalUsers,
    getTotalProducts,
    getTotalCategories,
    getTotalOrders,
    getTotalPointsRedeemed
};