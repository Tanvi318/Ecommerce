const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const productController = require("../controllers/productController");

// Public Routes
// Public Routes

router.get("/", productController.getProducts);

router.get(
    "/featured",
    productController.getFeaturedProducts
);

router.get(
    "/new-arrivals",
    productController.getNewArrivals
);

router.get(
    "/best-sellers",
    productController.getBestSellers
);

router.get(
    "/:id",
    productController.getProductById
);

// Admin Routes
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    productController.addProduct
);

router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    productController.updateProduct
);

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    productController.deleteProduct
);

module.exports = router;