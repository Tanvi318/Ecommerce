const adminModel = require("../models/adminModel");

// ==========================
// Dashboard Summary
// ==========================
const getDashboard = async (req, res) => {

    try {

        const [users] = await adminModel.getTotalUsers();
        const [products] = await adminModel.getTotalProducts();
        const [categories] = await adminModel.getTotalCategories();
        const [orders] = await adminModel.getTotalOrders();
        const [points] = await adminModel.getTotalPointsRedeemed();

        res.status(200).json({
            success: true,
            data: {
                totalUsers: users[0].totalUsers,
                totalProducts: products[0].totalProducts,
                totalCategories: categories[0].totalCategories,
                totalOrders: orders[0].totalOrders,
                totalPointsRedeemed: points[0].totalPointsRedeemed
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

module.exports = {
    getDashboard
};