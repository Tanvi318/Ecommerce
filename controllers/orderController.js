const db = require("../config/db");
const cartModel = require("../models/cartModel");
const orderModel = require("../models/orderModel");
const userModel = require("../models/userModel");
const productModel = require("../models/productModel");

// ==========================
// Checkout
// ==========================
const checkout = async (req, res) => {

    const connection = await db.promise().getConnection();

    try {

        const user_id = req.user.id;

        await connection.beginTransaction();

        const [cartItems] = await cartModel.getCartForCheckout(
            user_id,
            connection
        );

        if (cartItems.length === 0) {

            await connection.rollback();

            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });

        }

        let totalPoints = 0;

        for (const item of cartItems) {
            totalPoints += item.quantity * item.points_required;
        }

        const [userRows] = await userModel.getUserById(
            user_id,
            connection
        );

        if (userRows.length === 0) {

            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        const user = userRows[0];

        if (user.points < totalPoints) {

            await connection.rollback();

            return res.status(400).json({
                success: false,
                message: "Insufficient reward points"
            });

        }

        for (const item of cartItems) {

            if (item.quantity > item.stock) {

                await connection.rollback();

                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for Product ID ${item.product_id}`
                });

            }

        }

        const [orderResult] = await orderModel.createOrder(
            user_id,
            totalPoints,
            connection
        );

        const orderId = orderResult.insertId;

        for (const item of cartItems) {

            await orderModel.createOrderItem(
                orderId,
                item.product_id,
                item.quantity,
                item.points_required,
                connection
            );

        }

        await userModel.deductPoints(
            user_id,
            totalPoints,
            connection
        );

        for (const item of cartItems) {

            await productModel.reduceStock(
                item.product_id,
                item.quantity,
                connection
            );

        }

        await cartModel.clearCart(
            user_id,
            connection
        );

        await connection.commit();

        return res.status(200).json({
            success: true,
            message: "Order placed successfully",
            orderId
        });

    } catch (error) {

        await connection.rollback();

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Checkout failed"
        });

    } finally {

        connection.release();

    }

};

// ==========================
// User Order History
// ==========================
const getOrderHistory = async (req, res) => {

    try {

        const user_id = req.user.id;

        const [orders] = await orderModel.getOrderHistory(user_id);

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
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
// Order Details
// ==========================
const getOrderDetails = async (req, res) => {

    try {

        const user_id = req.user.id;

        const { orderId } = req.params;

        const [orderRows] = await orderModel.getOrderById(orderId);

        if (orderRows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Order not found"
            });

        }

        if (orderRows[0].user_id !== user_id) {

            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });

        }

        const [orderDetails] =
            await orderModel.getOrderDetails(orderId);

        res.status(200).json({
            success: true,
            count: orderDetails.length,
            data: orderDetails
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
// Admin - Get All Orders
// ==========================
const getAllOrders = async (req, res) => {

    try {

        const [orders] = await orderModel.getAllOrders();

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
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
// Admin - Update Order Status
// ==========================
const updateOrderStatus = async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        const allowedStatus = [
            "Pending",
            "Processing",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatus.includes(status)) {

            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });

        }

        const [rows] = await orderModel.getOrderById(id);

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Order not found"
            });

        }

        await orderModel.updateOrderStatus(id, status);

        res.status(200).json({
            success: true,
            message: "Order status updated successfully"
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
// Admin - Get Order Details
// ==========================
const getAdminOrderDetails = async (req, res) => {

    try {

        const { orderId } = req.params;


        const [orderRows] = await orderModel.getOrderById(orderId);


        if(orderRows.length === 0){

            return res.status(404).json({
                success:false,
                message:"Order not found"
            });

        }


        const [orderDetails] =
            await orderModel.getOrderDetails(orderId);


        res.status(200).json({

            success:true,

            order:{
                id: orderRows[0].id,
                user_id: orderRows[0].user_id,
                total_points: orderRows[0].total_points,
                status: orderRows[0].status,
                created_at: orderRows[0].created_at
            },

            products: orderDetails

        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};
module.exports = {
    checkout,
    getOrderHistory,
    getOrderDetails,
    getAllOrders,
    updateOrderStatus,
    getAdminOrderDetails
};