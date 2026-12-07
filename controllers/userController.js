const userProfileModel = require("../models/userProfileModel");
const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");

// Get Logged-in User Profile
const getProfile = async (req, res) => {

    try {

        const userId = req.user.id;

        const [rows] = await userProfileModel.getUserProfile(userId);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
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
// Update Profile
// ==========================
const updateProfile = async (req, res) => {

    try {

        const userId = req.user.id;
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and Email are required"
            });
        }

        await userModel.updateProfile(userId, name, email);

        res.status(200).json({
            success: true,
            message: "Profile updated successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Change Password
// ==========================
const changePassword = async (req, res) => {

    try {

        const userId = req.user.id;

        const { oldPassword, newPassword } = req.body;

        // Validation
        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Old password and new password are required"
            });
        }

        // Get current password
        const [rows] = await userModel.getPasswordById(userId);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare old password
        const isMatch = await bcrypt.compare(
            oldPassword,
            rows[0].password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Old password is incorrect"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password
        await userModel.updatePassword(
            userId,
            hashedPassword
        );

        res.status(200).json({
            success: true,
            message: "Password changed successfully"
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
// Upload Profile Image
// ==========================
const uploadProfileImage = async (req, res) => {

    try {

        const userId = req.user.id;

        // Check if image is uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        // Get old profile image
        const [rows] = await userModel.getProfileImage(userId);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const oldImage = rows[0].profile_image;

        // Delete old image if exists
        if (oldImage) {

            const imagePath = path.join(
                __dirname,
                "../uploads",
                oldImage
            );

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }

        }

        // Save new image
        await userModel.updateProfileImage(
            userId,
            req.file.filename
        );

        res.status(200).json({
            success: true,
            message: "Profile image uploaded successfully",
            image: req.file.filename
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
// Admin - Get All Users
// ==========================

const getAllUsers = async(req,res)=>{

    try{


        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const search = req.query.search || "";


        const offset = (page - 1) * limit;



        const [users] = await userModel.getAllUsers(
            search,
            limit,
            offset
        );


        const [count] = await userModel.countUsers(
            search
        );



        res.status(200).json({

            success:true,

            users,

            pagination:{

                page,

                limit,

                totalUsers:count[0].total,

                totalPages:Math.ceil(
                    count[0].total / limit
                )

            }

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
// Admin - User Details
// ==========================

const getUserDetails = async (req, res) => {

    try {

        const userId = req.params.id;


        // Get user

        const [users] = await userModel.getUserDetails(userId);


        if (users.length === 0) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        // Get total orders

        const [orderResult] =
            await userModel.getUserTotalOrders(userId);


        // Get total points redeemed

        const [pointsResult] =
            await userModel.getUserTotalPointsRedeemed(userId);


        res.status(200).json({

            success: true,

            user: users[0],

            stats: {

                totalOrders:
                    orderResult[0].totalOrders,

                totalPointsRedeemed:
                    pointsResult[0].totalPointsRedeemed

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


// ==========================
// Admin - Update User Role
// ==========================

const updateUserRole = async (req, res) => {

    try {

        const userId = req.params.id;

        const { role } = req.body;


        // Validate role

        if (!role) {

            return res.status(400).json({
                success: false,
                message: "Role is required"
            });

        }


        // Only allow these roles

        if (role !== "user" && role !== "admin") {

            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });

        }


        // Check whether user exists

        const [users] = await userModel.getUserDetails(userId);


        if (users.length === 0) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        // Update role

        await userModel.updateUserRole(
            userId,
            role
        );


        res.status(200).json({

            success: true,

            message: "User role updated successfully"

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
// Admin - Delete User
// ==========================

const deleteUser = async (req, res) => {

    try {

        const userId = req.params.id;


        // Check if user exists

        const [users] = await userModel.getUserDetails(userId);

        if (users.length === 0) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        // Check user's orders

        const [orderCount] = await userModel.countUserOrders(userId);

        const totalOrders = orderCount[0].totalOrders;


        // Don't delete users who have orders

        if (totalOrders > 0) {

            return res.status(400).json({
                success: false,
                message: "User cannot be deleted because they have existing orders",
                totalOrders
            });

        }


        // Delete user

        await userModel.deleteUser(userId);


        res.status(200).json({
            success: true,
            message: "User deleted successfully"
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
    getProfile,
    updateProfile,
    changePassword,
    uploadProfileImage,
    getAllUsers,
    getUserDetails,
    updateUserRole,
    deleteUser
};