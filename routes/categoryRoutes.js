const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/categoryController");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// Public Route
router.get("/", categoryController.getCategories);

// Admin Route
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    categoryController.addCategory
);

// Update Category
router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    categoryController.updateCategory
);


// Delete Category
router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    categoryController.deleteCategory
);
module.exports = router;