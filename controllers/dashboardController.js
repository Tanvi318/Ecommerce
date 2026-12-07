const dashboardModel = require("../models/dashboardModel");

// ==========================
// Admin Dashboard
// ==========================
const getDashboard = async (req, res) => {

    try {

        const [users] = await dashboardModel.getTotalUsers();
        const [products] = await dashboardModel.getTotalProducts();
        const [categories] = await dashboardModel.getTotalCategories();
        const [orders] = await dashboardModel.getTotalOrders();
        const [points] = await dashboardModel.getTotalPointsRedeemed();
        const [ordersByStatus] = await dashboardModel.getOrdersByStatus();
        const [topRedeemedProducts] = await dashboardModel.getTopRedeemedProducts();
        const [recentOrders] = await dashboardModel.getRecentOrders();

        res.status(200).json({
            success: true,
            data: {
                totalUsers: users[0].totalUsers,
                totalProducts: products[0].totalProducts,
                totalCategories: categories[0].totalCategories,
                totalOrders: orders[0].totalOrders,
                totalPointsRedeemed: points[0].totalPointsRedeemed,

                // Dashboard Analytics
                ordersByStatus,
                topRedeemedProducts,

                // Recent Data
                recentOrders
            }
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};


const getRecentOrders = async (req, res) => {

    try {

        const [recentOrders] = await dashboardModel.getRecentOrders();

        res.status(200).json({
            success: true,
            recentOrders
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
// Low Stock Products
// ==========================
const getLowStockProducts = async (req, res) => {

    try {

        const [lowStockProducts] =
            await dashboardModel.getLowStockProducts();

        res.status(200).json({
            success: true,
            lowStockProducts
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
// Recent Users
// ==========================
const getRecentUsers = async (req, res) => {

    try {

        const [recentUsers] =
            await dashboardModel.getRecentUsers();

        res.status(200).json({
            success: true,
            recentUsers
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
// Orders This Month
// ==========================
const getOrdersThisMonth = async (req, res) => {

    try {

        const [orders] =
            await dashboardModel.getOrdersThisMonth();

        res.status(200).json({
            success: true,
            totalOrders: orders[0].totalOrders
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
// New Users This Month
// ==========================
const getNewUsersThisMonth = async (req, res) => {

    try {

        const [users] =
            await dashboardModel.getNewUsersThisMonth();

        res.status(200).json({
            success: true,
            totalUsers: users[0].totalUsers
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
// Points Redeemed This Month
// ==========================
const getPointsThisMonth = async (req, res) => {

    try {

        const [points] =
            await dashboardModel.getPointsThisMonth();

        res.status(200).json({
            success: true,
            totalPoints: points[0].totalPoints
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
// Monthly Orders Trend
// ==========================
const getMonthlyOrders = async (req, res) => {

    try {

        const [monthlyOrders] =
            await dashboardModel.getMonthlyOrders();


        res.status(200).json({
            success: true,
            monthlyOrders
        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

// ==========================
// Monthly User Registrations
// ==========================
const getMonthlyUsers = async (req, res) => {

    try {

        const [monthlyUsers] =
            await dashboardModel.getMonthlyUsers();


        res.status(200).json({
            success: true,
            monthlyUsers
        });


    } catch(error) {

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

// ==========================
// Top Categories
// ==========================
const getTopCategories = async(req,res)=>{

    try{

        const [topCategories] =
        await dashboardModel.getTopCategories();


        res.status(200).json({
            success:true,
            topCategories
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

// ==========================
// Top Users by Points Redeemed
// ==========================
const getTopUsers = async(req,res)=>{

    try{

        const [topUsers] =
        await dashboardModel.getTopUsers();


        res.status(200).json({
            success:true,
            topUsers
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

// ==========================
// Order Status Statistics
// ==========================
const getOrderStatus = async(req,res)=>{

    try{

        const [orderStatus] =
        await dashboardModel.getOrderStatus();


        res.status(200).json({

            success:true,
            orderStatus

        });


    }
    catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:"Server Error"

        });

    }

};

// ==========================
// Top Redeemed Products
// ==========================
const getTopRedeemedProducts = async(req,res)=>{

    try{

        const [topRedeemedProducts] =
            await dashboardModel.getTopRedeemedProducts();


        res.status(200).json({

            success:true,
            topRedeemedProducts

        });


    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:"Server Error"

        });

    }

};
module.exports = {
    getDashboard,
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
    getOrderStatus,
    getTopRedeemedProducts
};