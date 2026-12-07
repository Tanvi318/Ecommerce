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
        `SELECT
            IFNULL(SUM(total_points), 0) AS totalPointsRedeemed
         FROM orders`
    );
};

// Orders By Status
const getOrdersByStatus = () => {
    return db.promise().query(
        `SELECT
            status,
            COUNT(*) AS totalOrders
        FROM orders
        GROUP BY status`
    );
};

// Top 5 Redeemed Products
const getTopRedeemedProducts = () => {
    return db.promise().query(
        `SELECT
            p.id,
            p.product_name,
            SUM(oi.quantity) AS totalQuantity,
            SUM(oi.quantity * oi.points_required) AS totalPointsRedeemed
        FROM order_items oi
        INNER JOIN products p
        ON oi.product_id = p.id
        GROUP BY
            p.id,
            p.product_name
        ORDER BY totalQuantity DESC
        LIMIT 5`
    );
};

// Recent Orders
const getRecentOrders = () => {

    return db.promise().query(
        `
        SELECT 
            o.id AS order_id,
            u.name AS user_name,
            o.total_points,
            o.status,
            o.created_at

        FROM orders o

        INNER JOIN users u
        ON o.user_id = u.id

        ORDER BY o.created_at DESC

        LIMIT 5
        `
    );

};

// Low Stock Products
const getLowStockProducts = () => {

    return db.promise().query(
        `
        SELECT
            id,
            product_name,
            stock,
            points_required
        FROM products
        WHERE stock <= 5
        ORDER BY stock ASC
        `
    );

};

// Recent Users
const getRecentUsers = () => {

    return db.promise().query(
        `
        SELECT
            id,
            name,
            email,
            points,
            created_at
        FROM users
        ORDER BY created_at DESC
        LIMIT 5
        `
    );

};

// Orders This Month
const getOrdersThisMonth = () => {

    return db.promise().query(
        `
        SELECT
            COUNT(*) AS totalOrders
        FROM orders
        WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
        AND YEAR(created_at) = YEAR(CURRENT_DATE())
        `
    );

};

// New Users This Month
const getNewUsersThisMonth = () => {

    return db.promise().query(
        `
        SELECT
            COUNT(*) AS totalUsers
        FROM users
        WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
        AND YEAR(created_at) = YEAR(CURRENT_DATE())
        `
    );

};

// ==========================
// Points Redeemed This Month
// ==========================
const getPointsThisMonth = () => {

    return db.promise().query(
        `
        SELECT
            IFNULL(SUM(total_points), 0) AS totalPoints
        FROM orders
        WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
        AND YEAR(created_at) = YEAR(CURRENT_DATE())
        `
    );

};

// ==========================
// Monthly Orders Trend
// ==========================
const getMonthlyOrders = () => {

    return db.promise().query(
        `
        SELECT
            MONTH(created_at) AS month,
            COUNT(*) AS totalOrders
        FROM orders
        WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
        GROUP BY MONTH(created_at)
        ORDER BY MONTH(created_at)
        `
    );

};

// ==========================
// Monthly User Registrations
// ==========================
const getMonthlyUsers = () => {

    return db.promise().query(
        `
        SELECT
            MONTH(created_at) AS month,
            COUNT(*) AS totalUsers
        FROM users
        WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
        GROUP BY MONTH(created_at)
        ORDER BY MONTH(created_at)
        `
    );

};

// ==========================
// Top Categories
// ==========================
const getTopCategories = () => {

    return db.promise().query(
        `
        SELECT
            c.category_name,
            SUM(oi.quantity) AS totalSold

        FROM order_items oi

        INNER JOIN products p
        ON oi.product_id = p.id

        INNER JOIN categories c
        ON p.category_id = c.id

        GROUP BY
            c.id,
            c.category_name

        ORDER BY totalSold DESC

        LIMIT 5
        `
    );

};

// ==========================
// Top Users by Points Redeemed
// ==========================
const getTopUsers = () => {

    return db.promise().query(
        `
        SELECT

            u.id,
            u.name,
            u.email,

            SUM(o.total_points) AS totalPointsRedeemed

        FROM orders o

        INNER JOIN users u
        ON o.user_id = u.id

        GROUP BY
            u.id,
            u.name,
            u.email

        ORDER BY totalPointsRedeemed DESC

        LIMIT 5
        `
    );

};


// ==========================
// Order Status Statistics
// ==========================
const getOrderStatus = () => {

    return db.promise().query(
        `
        SELECT
            status,
            COUNT(*) AS totalOrders
        FROM orders
        GROUP BY status
        `
    );

};


module.exports = {
    getTotalUsers,
    getTotalProducts,
    getTotalCategories,
    getTotalOrders,
    getTotalPointsRedeemed,
    getOrdersByStatus,
    getTopRedeemedProducts,
    getRecentOrders,
    getLowStockProducts,
    getRecentUsers,
    getOrdersThisMonth,
    getNewUsersThisMonth,
    getPointsThisMonth,
    getMonthlyOrders,
    getMonthlyUsers,
    getTopCategories,
    getTopUsers,
    getOrderStatus
};