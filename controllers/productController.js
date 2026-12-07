const productModel = require("../models/productModel");
const fs = require("fs");
const path = require("path");

// Add Product
const addProduct = async (req, res) => {
    try {

        const {
            category_id,
            product_name,
            description,
            points_required,
            stock
        } = req.body;

        const image = req.file ? req.file.filename : null;

        await productModel.createProduct(
            category_id,
            product_name,
            description,
            points_required,
            stock,
            image
        );

        res.status(201).json({
            success: true,
            message: "Product added successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

// Get Products
const getProducts = async (req, res) => {

    try {

        const {
            search = "",
            category = "",
            sort = "",
            page = 1,
            limit = 1000
        } = req.query;

        const offset = (page - 1) * limit;

        const [rows] = await productModel.getAllProducts(
            search,
            category,
            sort,
            limit,
            offset
        );

        const [countResult] = await productModel.getProductsCount(
            search,
            category
        );

        const totalProducts = countResult[0].total;

        res.status(200).json({
            success: true,
            currentPage: Number(page),
            totalPages: Math.ceil(totalProducts / limit),
            totalProducts,
            count: rows.length,
            data: rows
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Get Featured Products
const getFeaturedProducts = async (req, res) => {

    try {

        const [rows] = await productModel.getFeaturedProducts();

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Get New Arrivals
const getNewArrivals = async (req, res) => {

    try {

        const [rows] = await productModel.getNewArrivals();

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Get Best Sellers
const getBestSellers = async (req, res) => {

    try {

        const [rows] = await productModel.getBestSellers();

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};


// Get Products by Id
const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const [rows] = await productModel.getProductById(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// Update Product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            category_id,
            product_name,
            description,
            points_required,
            stock
        } = req.body;

        const [rows] = await productModel.getProductImage(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let image = rows[0].image;

        if (req.file) {
            // Delete old image
            if (image) {
                const imagePath = path.join(__dirname, "../uploads", image);

                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }
            }

            image = req.file.filename;
        }

        await productModel.updateProduct(
            id,
            category_id,
            product_name,
            description,
            points_required,
            stock,
            image
        );

        res.status(200).json({
            success: true,
            message: "Product updated successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

// Delete Product
const deleteProduct = async (req, res) => {

    try {

        const { id } = req.params;

        await productModel.deleteProduct(id);

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};
module.exports = {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    getNewArrivals,
    getBestSellers,
};