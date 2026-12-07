import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";
import {
    Link,
    useNavigate,
    useSearchParams,
} from "react-router-dom";

import {
    FaHeart,
    FaGift,
    FaStar,
    FaSearch,
    FaFilter,
    FaSortAmountDown
} from "react-icons/fa";
import {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
} from "../../services/wishlistService";

import { getProducts } from "../../services/productService";
import { addToCart } from "../../services/cartService";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");

    const search = searchParams.get("search") || "";


    const { loadCart } = useCart();

    const [selectedCategory, setSelectedCategory] = useState(category || "");
    const [sortBy, setSortBy] = useState("");
    const [searchText, setSearchText] = useState(search);
    const [wishlist, setWishlist] = useState([]);
    // Temporary Categories
    // Later these will come from API

    <div className="bg-white rounded-2xl shadow-lg p-6">

    <h2 className="text-xl font-bold mb-5">

        Categories

    </h2>

    {/* All Products */}

    <button
        onClick={() => setSelectedCategory("")}
        className={`block w-full text-left px-4 py-2 rounded-lg mb-2 transition
        ${
            selectedCategory === ""
                ? "bg-blue-600 text-white"
                : "hover:bg-blue-100"
        }`}
    >
        All Products
    </button>

    {categories.map((category) => (

        <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`block w-full text-left px-4 py-2 rounded-lg mb-2 transition
            ${
                selectedCategory == category.id
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-100"
            }`}
        >
            {category.category_name}
        </button>

    ))}

</div>

    useEffect(() => {

        fetchProducts();
        fetchCategories();
        fetchWishlist();
    }, [searchText, selectedCategory, sortBy]);

    const fetchProducts = async () => {

        try {

            const response = await getProducts({
                search: searchText,
                category: selectedCategory,
                sort: sortBy,
            });

            setProducts(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const fetchCategories = async () => {

    try {

        const response = await getCategories();

        setCategories(response.data);

    } catch (error) {

        console.log(error);

    }

};
    const handleAddToCart = async (productId) => {

        const token = localStorage.getItem("token");

        if (!token) {

            toast.error("Please login first");

            navigate("/login");

            return;

        }

        try {

            const response = await addToCart(productId, 1);

            if (response.success) {

                await loadCart();

                toast.success(response.message);

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to add product to cart"
            );

        }

    };


    const handleWishlist = async (productId) => {

    const token = localStorage.getItem("token");

    if (!token) {
        toast.error("Please login first");
        navigate("/login");
        return;
    }

    try {

        if (isWishlisted(productId)) {

            const response = await removeFromWishlist(productId);

            toast.success(response.message);

        } else {

            const response = await addToWishlist(productId);

            toast.success(response.message);

        }

        fetchWishlist();

    } catch (error) {

        toast.error(
            error.response?.data?.message ||
            "Wishlist operation failed"
        );
    }
};

const fetchWishlist = async () => {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

        const response = await getWishlist();

        setWishlist(response.data);

    } catch (error) {

        console.log(error);

    }

};

const isWishlisted = (productId) => {

    return wishlist.some(item => item.product_id === productId);

};
    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            {/* Heading */}

            <div className="mb-10">

                <h1 className="text-4xl font-bold text-gray-800">

                    Explore Products

                </h1>

                <p className="text-gray-500 mt-2">

                    Browse products, search, filter and discover amazing products.

                </p>

            </div>

            <div className="grid lg:grid-cols-4 gap-8">

                {/* Sidebar */}

                <aside className="lg:col-span-1">

                    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">

                        {/* Search */}

                        <div>

                            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">

                                <FaSearch />

                                Search Products

                            </h3>

                            <div className="relative">

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    className="w-full border rounded-xl px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <FaSearch className="absolute right-4 top-4 text-gray-400" />

                            </div>

                        </div>

                        {/* Categories */}

                        <div className="mt-10">

                            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">

                                <FaFilter />

                                Categories

                            </h3>

                            <div className="space-y-2">

                                {categories.map((cat) => (



                                    <button
                                        key={cat.id}
                                        onClick={() =>
                                            setSelectedCategory(cat.id === "" ? "" : cat.id)
                                        }
                                        className={`block w-full text-left px-4 py-2 rounded-lg transition
        ${selectedCategory === cat.id
                                                ? "bg-blue-600 text-white"
                                                : "hover:bg-blue-100"
                                            }`}
                                    >
                                        {cat.category_name}
                                    </button>

                                ))}

                            </div>

                        </div>

                        {/* Sort */}

                        <div className="mt-10">

                            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">

                                <FaSortAmountDown />

                                Sort Products

                            </h3>

                            <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
>
    <option value="">
        Default
    </option>

    <option value="asc">
        Points : Low to High
    </option>

    <option value="desc">
        Points : High to Low
    </option>
</select>

                        </div>

                    </div>

                </aside>

                {/* Products */}

                <div className="lg:col-span-3">

                    <div className="flex justify-between items-center mb-8">

                        <h2 className="text-2xl font-bold">

                            Products

                        </h2>

                        <span className="text-gray-500">

                            {products.length} Products Found

                        </span>

                    </div>

                    {products.length === 0 ? (

                        <p className="text-center text-gray-500 text-lg">

                            No Products Found

                        </p>

                    ) : (

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                            {products.map((product) => (

                                <div
                                    key={product.id}
                                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                                >

                                    {/* Product Image */}

                                    <div className="relative h-64 bg-gray-100 flex items-center justify-center p-5 overflow-hidden">

                                        {/* Wishlist */}

                                        <button
    onClick={() => handleWishlist(product.id)}
    className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-red-100 transition"
>

    <FaHeart
    className={`transition ${
        isWishlisted(product.id)
            ? "text-red-500"
            : "text-gray-500 hover:text-red-500"
    }`}
/>

</button>

                                        <img
                                            src={`http://localhost:5000/uploads/${product.image}`}
                                            alt={product.product_name}
                                            className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
                                        />

                                    </div>

                                    {/* Product Details */}

                                    <div className="p-5">

                                        {/* Category */}

                                        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">

                                            {product.category_name}

                                        </span>

                                        {/* Product Name */}

                                        <h2 className="text-xl font-bold mt-3">

                                            {product.product_name}

                                        </h2>

                                        {/* Rating */}

                                        <div className="flex items-center gap-1 mt-2">

                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />

                                            <span className="text-sm text-gray-500 ml-1">

                                                (4.8)

                                            </span>

                                        </div>

                                        {/* Reward Points */}

                                        <div className="flex items-center gap-2 mt-4">

                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">

                                                <FaGift />

                                                {product.points_required} Points

                                            </span>

                                        </div>

                                        {/* Stock */}

                                        <div className="mt-4">

                                            {product.stock > 0 ? (

                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">

                                                    🟢 In Stock ({product.stock})

                                                </span>

                                            ) : (

                                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">

                                                    🔴 Out of Stock

                                                </span>

                                            )}

                                        </div>

                                        {/* Buttons */}

                                        <div className="flex gap-3 mt-6">

                                            <Link
                                                to={`/products/${product.id}`}
                                                className="w-1/2 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                                            >

                                                Details

                                            </Link>

                                            <button
                                                onClick={() => handleAddToCart(product.id)}
                                                className="w-1/2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                                            >

                                                Add Cart

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

};

export default Products;