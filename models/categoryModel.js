const db = require("../config/db");


// Add Category
const createCategory = (category_name) => {
    return db.promise().query(
        "INSERT INTO categories (category_name) VALUES (?)",
        [category_name]
    );
};


// Get All Categories
// Get All Categories with Search + Product Count

const getAllCategories = (search = "") => {

    return db.promise().query(
        `
        SELECT
            c.id,
            c.category_name,
            COUNT(p.id) AS product_count

        FROM categories c

        LEFT JOIN products p
            ON c.id = p.category_id

        WHERE c.category_name LIKE ?

        GROUP BY
            c.id,
            c.category_name

        ORDER BY
            c.id ASC
        `,
        [`%${search}%`]
    );

};


// Update Category
const updateCategory = (id, category_name) => {
    return db.promise().query(
        "UPDATE categories SET category_name = ? WHERE id = ?",
        [category_name, id]
    );
};


// Delete Category
const deleteCategory = (id) => {
    return db.promise().query(
        "DELETE FROM categories WHERE id = ?",
        [id]
    );
};


// Count Products in Category

const countProductsByCategory = (categoryId) => {

    return db.promise().query(
        `
        SELECT COUNT(*) AS totalProducts
        FROM products
        WHERE category_id = ?
        `,
        [categoryId]
    );

};
module.exports = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory,
    countProductsByCategory
};