const categoryModel = require("../models/categoryModel");

// Add Category
const addCategory = async (req, res) => {
    try {
        const { category_name } = req.body;

        if (!category_name) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        await categoryModel.createCategory(category_name);

        res.status(201).json({
            success: true,
            message: "Category added successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

const getCategories = async (req, res) => {

    try {

        const { search = "" } = req.query;


        const [rows] =
            await categoryModel.getAllCategories(search);


        res.status(200).json({

            success: true,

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


// Update Category
const updateCategory = async (req, res) => {

    try {

        const { id } = req.params;
        const { category_name } = req.body;


        if (!category_name) {
            return res.status(400).json({
                success:false,
                message:"Category name is required"
            });
        }


        await categoryModel.updateCategory(
            id,
            category_name
        );


        res.status(200).json({
            success:true,
            message:"Category updated successfully"
        });


    } catch(error) {

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }
};


// Delete Category
// Delete Category

const deleteCategory = async (req, res) => {

    try {

        const { id } = req.params;


        // Check category

        const [category] =
            await categoryModel.getAllCategories();


        const categoryExists =
            category.find(
                item => item.id == id
            );


        if (!categoryExists) {

            return res.status(404).json({

                success: false,

                message: "Category not found"

            });

        }


        // Check products

        const [result] =
            await categoryModel.countProductsByCategory(id);


        const totalProducts =
            result[0].totalProducts;


        if (totalProducts > 0) {

            return res.status(400).json({

                success: false,

                message:
                    `Cannot delete category because it contains ${totalProducts} product(s).`

            });

        }


        // Delete

        await categoryModel.deleteCategory(id);


        res.status(200).json({

            success: true,

            message: "Category deleted successfully"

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
    addCategory,
    getCategories,
    updateCategory,
    deleteCategory
};