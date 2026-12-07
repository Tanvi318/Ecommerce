const db = require("../config/db");

// Add Product
const createProduct = (
    category_id,
    product_name,
    description,
    points_required,
    stock,
    image
) => {
    return db.promise().query(
        `INSERT INTO products
        (category_id, product_name, description, points_required, stock, image)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            category_id,
            product_name,
            description,
            points_required,
            stock,
            image
        ]
    );
};


// Get All Products (Search + Category + Sorting + Pagination)
const getAllProducts = (
    search = "",
    category = "",
    sort = "",
    limit = 10,
    offset = 0
) => {

    let query = `
        SELECT
            p.id,
            p.category_id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        WHERE p.product_name LIKE ?
    `;

    const values = [`%${search}%`];

    // Category Filter
    if (category) {
        query += " AND p.category_id = ?";
        values.push(category);
    }

    // Sorting
    if (sort === "asc") {
        query += " ORDER BY p.points_required ASC";
    } else if (sort === "desc") {
        query += " ORDER BY p.points_required DESC";
    }

    // Pagination
    query += " LIMIT ? OFFSET ?";

    values.push(Number(limit));
    values.push(Number(offset));

    return db.promise().query(query, values);

};

// Count Products
const getProductsCount = (search = "", category = "") => {

    let query = `
        SELECT COUNT(*) AS total
        FROM products
        WHERE product_name LIKE ?
    `;

    const values = [`%${search}%`];

    if (category) {
        query += " AND category_id = ?";
        values.push(category);
    }

    return db.promise().query(query, values);

};

// Get Product By ID
const getProductById = (id) => {
    return db.promise().query(
        `SELECT
            p.id,
            p.category_id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        WHERE p.id = ?`,
        [id]
    );
};

// Update Product
const updateProduct = (
    id,
    category_id,
    product_name,
    description,
    points_required,
    stock,
    image
) => {
    return db.promise().query(
        `UPDATE products
        SET
            category_id = ?,
            product_name = ?,
            description = ?,
            points_required = ?,
            stock = ?,
            image = ?
        WHERE id = ?`,
        [
            category_id,
            product_name,
            description,
            points_required,
            stock,
            image,
            id
        ]
    );
};
const getProductImage = (id) => {
    return db.promise().query(
        "SELECT image FROM products WHERE id = ?",
        [id]
    );
};

// Delete Product
const deleteProduct = (id) => {

    return db.promise().query(
        "DELETE FROM products WHERE id=?",
        [id]
    );

};

// Get Product Stock
const getProductStock = (id) => {
    return db.promise().query(
        "SELECT stock FROM products WHERE id = ?",
        [id]
    );
};

// Reduce Product Stock
const reduceStock = (product_id, quantity, connection) => {
    return connection.query(
        "UPDATE products SET stock = stock - ? WHERE id = ?",
        [quantity, product_id]
    );
};

const getFeaturedProducts = () => {

    return db.promise().query(

        `SELECT
            p.id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        WHERE p.category_id IN (1,2,3,14)
        LIMIT 4`

    );

};

const getNewArrivals = () => {

    return db.promise().query(

        `SELECT
            p.id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        ORDER BY p.id DESC
        LIMIT 4`

    );

};

const getBestSellers = () => {

    return db.promise().query(

        `SELECT
            p.id,
            p.product_name,
            p.description,
            p.points_required,
            p.stock,
            p.image,
            c.category_name
        FROM products p
        INNER JOIN categories c
        ON p.category_id = c.id
        ORDER BY p.points_required DESC
        LIMIT 4`

    );

};
module.exports = {
    createProduct,
    getAllProducts,
    getProductsCount,
    getProductById,
    updateProduct,
    deleteProduct,
    getProductImage,
    getProductStock,
    reduceStock,
    getFeaturedProducts,
    getNewArrivals,
    getBestSellers
};