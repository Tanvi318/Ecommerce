const db = require("../config/db");

// Create Order
const createOrder = (user_id, total_points, connection) => {
    return connection.query(
        `INSERT INTO orders(user_id, total_points)
         VALUES(?, ?)`,
        [user_id, total_points]
    );
};

// Add Order Item
const createOrderItem = (
    order_id,
    product_id,
    quantity,
    points_required,
    connection
) => {
    return connection.query(
        `INSERT INTO order_items
        (order_id, product_id, quantity, points_required)
        VALUES (?, ?, ?, ?)`,
        [
            order_id,
            product_id,
            quantity,
            points_required
        ]
    );
};

// Get Order History
const getOrderHistory = (user_id) => {
    return db.promise().query(
        `SELECT
            id,
            total_points,
            status,
            created_at
        FROM orders
        WHERE user_id = ?
        ORDER BY created_at DESC`,
        [user_id]
    );
};

// Get Order By ID
const getOrderById = (order_id) => {
    return db.promise().query(
        "SELECT * FROM orders WHERE id = ?",
        [order_id]
    );
};

// Get Order Details
const getOrderDetails = (order_id) => {
    return db.promise().query(
        `SELECT
            oi.id,
            oi.order_id,
            oi.product_id,
            p.product_name,
            p.description,
            p.image,
            oi.quantity,
            oi.points_required,
            (oi.quantity * oi.points_required) AS total_points
        FROM order_items oi
        INNER JOIN products p
        ON oi.product_id = p.id
        WHERE oi.order_id = ?`,
        [order_id]
    );
};

const getAllOrders = () => {
    return db.promise().query(`
        SELECT
            o.id,
            u.name,
            u.email,
            o.total_points,
            o.status,
            o.created_at
        FROM orders o
        INNER JOIN users u
        ON o.user_id = u.id
        ORDER BY o.created_at DESC
    `);
};

// Update Order Status
const updateOrderStatus = (id, status) => {
    return db.promise().query(
        "UPDATE orders SET status = ? WHERE id = ?",
        [status, id]
    );
};
module.exports = {
    createOrder,
    createOrderItem,
    getOrderHistory,
    getOrderById,
    getOrderDetails,
    getAllOrders,
    updateOrderStatus
};