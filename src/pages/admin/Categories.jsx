import { useEffect, useState } from "react";

import {
    Pencil,
    Trash2,
    Plus,
    X,
    Search
} from "lucide-react";

import {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../../services/categoryService";

const Categories = () => {

    const [categories, setCategories] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [editingCategory, setEditingCategory] = useState(null);

    const [categoryName, setCategoryName] = useState("");

    const [search, setSearch] = useState("");

    // ==========================
    // Fetch Categories
    // ==========================

    useEffect(() => {

        fetchCategories();

    }, []);


    const fetchCategories = async (searchValue = search) => {

        try {

            const response = await getCategories(searchValue);

            setCategories(response.data);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to fetch categories"
            );

        }

    };


    // ==========================
    // Search Categories
    // ==========================

    const handleSearch = () => {

        fetchCategories(search.trim());

    };


    // ==========================
    // Clear Search
    // ==========================

    const handleClearSearch = () => {

        setSearch("");

        fetchCategories("");

    };


    // ==========================
    // Search on Enter
    // ==========================

    const handleSearchKeyDown = (e) => {

        if (e.key === "Enter") {

            handleSearch();

        }

    };


    // ==========================
    // Open Add Modal
    // ==========================

    const handleAddClick = () => {

        setEditingCategory(null);

        setCategoryName("");

        setShowModal(true);

    };


    // ==========================
    // Open Edit Modal
    // ==========================

    const handleEditClick = (category) => {

        setEditingCategory(category);

        setCategoryName(category.category_name);

        setShowModal(true);

    };


    // ==========================
    // Submit Category
    // ==========================

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!categoryName.trim()) {

            alert("Category name is required");

            return;

        }


        try {

            if (editingCategory) {

                await updateCategory(
                    editingCategory.id,
                    categoryName.trim()
                );

            } else {

                await addCategory(
                    categoryName.trim()
                );

            }


            setShowModal(false);

            setEditingCategory(null);

            setCategoryName("");

            // Refresh categories while preserving search
            fetchCategories(search.trim());


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };


    // ==========================
    // Delete Category
    // ==========================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );


        if (!confirmDelete) {

            return;

        }


        try {

            await deleteCategory(id);


            // Refresh from backend so product count
            // and search results stay accurate
            fetchCategories(search.trim());


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to delete category"
            );

        }

    };


    // ==========================
    // Close Modal
    // ==========================

    const handleCloseModal = () => {

        setShowModal(false);

        setEditingCategory(null);

        setCategoryName("");

    };


    return (

        <div className="
            max-w-7xl
            mx-auto
            px-6
            py-10
        ">


            {/* Header */}

            <div className="
                flex
                flex-col
                md:flex-row
                justify-between
                gap-4
                items-start
                md:items-center
                mb-10
            ">


                <h1 className="text-4xl font-bold">
                    Categories
                </h1>


                <div className="
                    flex
                    flex-wrap
                    gap-3
                ">


                    {/* Search Input */}

                    <input

                        type="text"

                        placeholder="Search categories..."

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                        onKeyDown={handleSearchKeyDown}

                        className="
                            border
                            border-gray-300
                            px-4
                            py-3
                            rounded-lg
                            w-64
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "

                    />


                    {/* Search Button */}

                    <button

                        onClick={handleSearch}

                        className="
                            bg-gray-800
                            text-white
                            px-5
                            py-3
                            rounded-lg
                            flex
                            items-center
                            gap-2
                            hover:bg-gray-900
                        "

                    >

                        <Search size={20} />

                        Search

                    </button>


                    {/* Clear Button */}

                    {search && (

                        <button

                            onClick={handleClearSearch}

                            className="
                                bg-gray-200
                                text-gray-700
                                px-5
                                py-3
                                rounded-lg
                                hover:bg-gray-300
                            "

                        >

                            Clear

                        </button>

                    )}


                    {/* Add Category */}

                    <button

                        onClick={handleAddClick}

                        className="
                            bg-blue-600
                            text-white
                            px-5
                            py-3
                            rounded-lg
                            flex
                            items-center
                            gap-2
                            hover:bg-blue-700
                            whitespace-nowrap
                        "

                    >

                        <Plus size={20} />

                        Add Category

                    </button>


                </div>


            </div>


            {/* Categories Table */}

            <div className="
                bg-white
                rounded-xl
                shadow-md
                overflow-hidden
            ">


                <table className="w-full">


                    <thead className="bg-gray-100">


                        <tr>

                            <th className="
                                p-4
                                text-left
                            ">
                                ID
                            </th>


                            <th className="
                                p-4
                                text-left
                            ">
                                Category Name
                            </th>


                            <th className="
                                p-4
                                text-left
                            ">
                                Products
                            </th>


                            <th className="
                                p-4
                                text-left
                            ">
                                Actions
                            </th>

                        </tr>


                    </thead>


                    <tbody>


                        {categories.length > 0 ? (

                            categories.map((category) => (

                                <tr
                                    key={category.id}
                                    className="
                                        border-b
                                        hover:bg-gray-50
                                    "
                                >


                                    {/* ID */}

                                    <td className="p-4">

                                        {category.id}

                                    </td>


                                    {/* Category Name */}

                                    <td className="
                                        p-4
                                        font-medium
                                    ">

                                        {category.category_name}

                                    </td>


                                    {/* Product Count */}

                                    <td className="p-4">

                                        <span className="
                                            bg-blue-100
                                            text-blue-700
                                            px-3
                                            py-1
                                            rounded-full
                                            font-medium
                                        ">

                                            {category.product_count}

                                        </span>

                                    </td>


                                    {/* Actions */}

                                    <td className="p-4">

                                        <div className="
                                            flex
                                            gap-3
                                        ">


                                            {/* Edit */}

                                            <button

                                                onClick={() =>
                                                    handleEditClick(
                                                        category
                                                    )
                                                }

                                                className="
                                                    bg-yellow-500
                                                    text-white
                                                    px-4
                                                    py-2
                                                    rounded-lg
                                                    flex
                                                    items-center
                                                    gap-2
                                                    hover:bg-yellow-600
                                                "

                                            >

                                                <Pencil size={18} />

                                                Edit

                                            </button>


                                            {/* Delete */}

                                            <button

                                                onClick={() =>
                                                    handleDelete(
                                                        category.id
                                                    )
                                                }

                                                className="
                                                    bg-red-500
                                                    text-white
                                                    px-4
                                                    py-2
                                                    rounded-lg
                                                    flex
                                                    items-center
                                                    gap-2
                                                    hover:bg-red-600
                                                "

                                            >

                                                <Trash2 size={18} />

                                                Delete

                                            </button>


                                        </div>

                                    </td>


                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="
                                        p-8
                                        text-center
                                        text-gray-500
                                    "
                                >

                                    No Categories Found

                                </td>

                            </tr>

                        )}


                    </tbody>


                </table>


            </div>


            {/* Add / Edit Modal */}

            {showModal && (

                <div className="
                    fixed
                    inset-0
                    bg-black/50
                    flex
                    items-center
                    justify-center
                    z-50
                    px-4
                ">


                    <div className="
                        bg-white
                        w-full
                        max-w-md
                        rounded-2xl
                        shadow-xl
                        p-6
                    ">


                        {/* Modal Header */}

                        <div className="
                            flex
                            justify-between
                            items-center
                            mb-6
                        ">


                            <h2 className="
                                text-2xl
                                font-bold
                            ">

                                {editingCategory
                                    ? "Edit Category"
                                    : "Add Category"
                                }

                            </h2>


                            <button

                                onClick={handleCloseModal}

                                className="
                                    text-gray-500
                                    hover:text-gray-800
                                "

                            >

                                <X size={24} />

                            </button>


                        </div>


                        {/* Form */}

                        <form onSubmit={handleSubmit}>


                            <label className="
                                block
                                text-sm
                                font-medium
                                text-gray-700
                                mb-2
                            ">

                                Category Name

                            </label>


                            <input

                                type="text"

                                value={categoryName}

                                onChange={(e) =>
                                    setCategoryName(
                                        e.target.value
                                    )
                                }

                                placeholder="Enter category name"

                                className="
                                    w-full
                                    border
                                    border-gray-300
                                    rounded-lg
                                    px-4
                                    py-3
                                    outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "

                            />


                            {/* Buttons */}

                            <div className="
                                flex
                                gap-3
                                mt-6
                            ">


                                <button

                                    type="button"

                                    onClick={handleCloseModal}

                                    className="
                                        flex-1
                                        bg-gray-200
                                        text-gray-700
                                        py-3
                                        rounded-lg
                                        hover:bg-gray-300
                                    "

                                >

                                    Cancel

                                </button>


                                <button

                                    type="submit"

                                    className="
                                        flex-1
                                        bg-blue-600
                                        text-white
                                        py-3
                                        rounded-lg
                                        hover:bg-blue-700
                                    "

                                >

                                    {editingCategory
                                        ? "Update Category"
                                        : "Add Category"
                                    }

                                </button>


                            </div>


                        </form>


                    </div>


                </div>

            )}


        </div>

    );

};

export default Categories;

