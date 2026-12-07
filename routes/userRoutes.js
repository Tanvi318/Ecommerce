const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const adminMiddleware = require("../middlewares/adminMiddleware");

// Get Logged-in User Profile
router.get(
    "/profile",
    authMiddleware,
    userController.getProfile
);

router.put(
    "/profile",
    authMiddleware,
    userController.updateProfile
);

router.put(
    "/change-password",
    authMiddleware,
    userController.changePassword
);

router.put(
    "/profile-image",
    authMiddleware,
    upload.single("image"),
    userController.uploadProfileImage
);


// ==========================
// ADMIN USER MANAGEMENT
// ==========================


// Get all users

router.get(

"/admin/all",

authMiddleware,

adminMiddleware,

userController.getAllUsers

);



// Get user details

router.get(

"/admin/:id",

authMiddleware,

adminMiddleware,

userController.getUserDetails

);

// Admin - Change User Role

router.put(

    "/admin/role/:id",

    authMiddleware,

    adminMiddleware,

    userController.updateUserRole

);


// Admin - Delete User

router.delete(
    "/admin/:id",
    authMiddleware,
    adminMiddleware,
    userController.deleteUser
);
module.exports = router;