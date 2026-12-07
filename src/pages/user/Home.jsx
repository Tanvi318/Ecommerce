import { Link } from "react-router-dom";
import { FaSearch, FaShoppingBag, FaUserPlus, FaUserCircle, FaShippingFast, FaGift, FaShieldAlt, FaLaptop, FaMobileAlt, FaTshirt, FaBook, FaGamepad, FaHeadphones, FaCouch, FaHome, FaTv, FaFootballBall, FaPaintBrush, FaClock, FaHeart, FaStar, FaFire } from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import HeroImage from "../../assets/hero-shopping.png";

import { getCategories } from "../../services/categoryService";

import {
    getFeaturedProducts,
    getNewArrivals,
    getBestSellers
} from "../../services/productService";

import { addToCart } from "../../services/cartService";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import { toast } from "react-toastify";
import {
    getWishlist,
    addToWishlist,
    removeFromWishlist,
} from "../../services/wishlistService";

const Home = () => {

    const [categories, setCategories] = useState([]);

    const [featuredProducts, setFeaturedProducts] = useState([]);

    const [newArrivals, setNewArrivals] = useState([]);

    const [bestSellers, setBestSellers] = useState([]);

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [wishlistIds, setWishlistIds] = useState([]);
    const handleSearch = () => {

        if (!search.trim()) {
            navigate("/products");
            return;
        }

        navigate(`/products?search=${encodeURIComponent(search)}`);

    };

    const { loadCart } = useCart();
    const { isAuthenticated } = useAuth();

    useEffect(() => {

        fetchCategories();

        fetchFeaturedProducts();

        fetchNewArrivals();

        fetchBestSellers();

        loadWishlist();

    }, []);

    const fetchCategories = async () => {

        try {

            const response = await getCategories();

            setCategories(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const fetchFeaturedProducts = async () => {

        try {

            const response = await getFeaturedProducts();

            setFeaturedProducts(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const fetchNewArrivals = async () => {

        try {

            const response = await getNewArrivals();

            setNewArrivals(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const fetchBestSellers = async () => {

        try {

            const response = await getBestSellers();

            setBestSellers(response.data);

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
                "Failed to add product"
            );

        }

    };


    const loadWishlist = async () => {
        try {
            const response = await getWishlist();

            setWishlistIds(
                response.data.map((item) => item.product_id)
            );

        } catch (error) {
            console.log(error);
        }
    };


    const handleWishlistToggle = async (productId) => {

        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login first");
            navigate("/login");
            return;
        }

        try {

            if (wishlistIds.includes(productId)) {

                await removeFromWishlist(productId);

                setWishlistIds((prev) =>
                    prev.filter((id) => id !== productId)
                );

                toast.success("Removed from wishlist");

            } else {

                await addToWishlist(productId);

                setWishlistIds((prev) => [...prev, productId]);

                toast.success("Added to wishlist");

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        }

    };
    const categoryIcons = {

        Electronics: <FaLaptop />,
        Mobiles: <FaMobileAlt />,
        Fashion: <FaTshirt />,
        Books: <FaBook />,
        Gaming: <FaGamepad />,
        Furniture: <FaCouch />,
        Beauty: <FaPaintBrush />,
        Home: <FaHome />,
        Appliances: <FaTv />,
        Sports: <FaFootballBall />,
        Watches: <FaClock />,
        Accessories: <FaHeadphones />

    };

    return (

        <>

            {/* HERO */}

            <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 overflow-hidden">

                <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        <div>

                            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-5 py-2 rounded-full text-sm font-semibold text-white">

                                <FaGift />

                                Rewards Based Shopping

                            </span>

                            <h1 className="mt-8 text-5xl lg:text-6xl font-extrabold text-white leading-tight">

                                Shop Smarter

                                <br />

                                Redeem With

                                <span className="text-yellow-300">

                                    {" "}Reward Points

                                </span>

                            </h1>

                            <p className="mt-8 text-lg text-blue-100 leading-8">

                                Discover premium electronics, fashion,
                                accessories, gaming, books and much more.
                                Redeem products using your reward points.

                            </p>



                            <div className="mt-10 flex flex-wrap gap-5">

                                {/* Shop Now */}

                                <Link
                                    to="/products"
                                    className="
            flex
            items-center
            gap-3
            bg-white
            text-blue-700
            px-8
            py-4
            rounded-xl
            font-bold
            shadow-lg
            hover:scale-105
            transition
        "
                                >

                                    <FaShoppingBag />

                                    Shop Now

                                </Link>


                                {/* Dynamic Join Free / My Profile Button */}

                                {isAuthenticated ? (

                                    <Link
                                        to="/profile"
                                        className="
                flex
                items-center
                gap-3
                border-2
                border-white
                text-white
                px-8
                py-4
                rounded-xl
                font-bold
                hover:bg-white
                hover:text-blue-700
                transition
            "
                                    >

                                        <FaUserCircle />

                                        My Profile

                                    </Link>

                                ) : (

                                    <Link
                                        to="/register"
                                        className="
                flex
                items-center
                gap-3
                border-2
                border-white
                text-white
                px-8
                py-4
                rounded-xl
                font-bold
                hover:bg-white
                hover:text-blue-700
                transition
            "
                                    >

                                        <FaUserPlus />

                                        Join Free

                                    </Link>

                                )}

                            </div>


                            <div className="grid grid-cols-3 gap-6 mt-14">

                                <div className="text-center text-white">

                                    <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center text-2xl">

                                        <FaShippingFast />

                                    </div>

                                    <p className="mt-3 font-semibold">

                                        Fast Delivery

                                    </p>

                                </div>

                                <div className="text-center text-white">

                                    <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center text-2xl">

                                        <FaGift />

                                    </div>

                                    <p className="mt-3 font-semibold">

                                        Rewards

                                    </p>

                                </div>

                                <div className="text-center text-white">

                                    <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center text-2xl">

                                        <FaShieldAlt />

                                    </div>

                                    <p className="mt-3 font-semibold">

                                        Secure

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="hidden lg:flex justify-center relative">

                            <div className="absolute w-80 h-80 rounded-full bg-blue-400 blur-3xl opacity-30"></div>

                            <img
                                src={HeroImage}
                                alt="Shopping"
                                className="relative z-10 w-[520px]"
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* SEARCH */}

            <section className="-mt-10 relative z-20">

                <div className="max-w-5xl mx-auto px-6">

                    <div className="bg-white rounded-2xl shadow-2xl flex items-center gap-4 px-6 py-5">

                        <FaSearch className="text-gray-400 text-2xl" />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSearch();
                                }
                            }}
                            className="flex-1 outline-none text-lg"
                        />

                        <button
                            onClick={handleSearch}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
                        >
                            Search Products
                        </button>

                    </div>

                </div>

            </section>

            {/* ================= CATEGORIES ================= */}

            <section className="max-w-7xl mx-auto px-6 py-20">

                <div className="text-center mb-14">

                    <span className="text-blue-600 font-semibold uppercase tracking-widest">
                        Explore
                    </span>

                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                        Shop By Categories
                    </h2>

                    <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                        Browse through our popular categories and redeem exciting
                        products using your reward points.
                    </p>

                    <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                </div>

                <div className="overflow-x-auto scrollbar-hide">

                    <div className="flex gap-8 min-w-max pb-4 px-2">

                        {categories.length > 0 ? (

                            categories.map((category) => (

                                <Link
                                    key={category.id}
                                    to={`/products?category=${category.id}`}
                                    className="group flex-shrink-0 w-32 text-center"
                                >

                                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-gray-100 shadow-md flex items-center justify-center transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-2xl group-hover:-translate-y-2">

                                        <div className="text-4xl text-blue-600 group-hover:text-white transition">

                                            {categoryIcons[category.category_name] || <FaShoppingBag />}

                                        </div>

                                    </div>

                                    <h3 className="mt-5 font-semibold text-gray-700 group-hover:text-blue-600 transition">

                                        {category.category_name}

                                    </h3>

                                    <div className="w-0 group-hover:w-12 h-1 bg-blue-600 rounded-full mx-auto mt-3 transition-all duration-300"></div>

                                </Link>

                            ))

                        ) : (

                            <div className="w-full text-center text-gray-500">

                                No Categories Found

                            </div>

                        )}

                    </div>

                </div>

            </section>


            {/* ================= FEATURED PRODUCTS ================= */}

            <section className="bg-gradient-to-b from-gray-50 to-white py-24">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-14">

                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            FEATURED COLLECTION
                        </span>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                            Featured Products
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                            Discover our hand-picked premium products chosen specially for you.
                        </p>

                        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                    </div>

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {featuredProducts.map((product) => (

                            <div
                                key={product.id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
                            >

                                {/* Image */}

                                <div className="relative h-64 bg-gray-100 flex items-center justify-center overflow-hidden">

                                    {/* Category */}

                                    <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">

                                        {product.category_name}

                                    </span>

                                    {/* Wishlist */}

                                    <button
                                        onClick={() => handleWishlistToggle(product.id)}
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center transition"
                                    >
                                        <FaHeart
                                            className={`text-xl ${wishlistIds.includes(product.id)
                                                ? "text-red-500"
                                                : "text-gray-400 hover:text-red-500"
                                                }`}
                                        />
                                    </button>

                                    <img
                                        src={`http://localhost:5000/uploads/${product.image}`}
                                        alt={product.product_name}
                                        className="w-44 h-44 object-contain group-hover:scale-110 transition duration-500"
                                    />

                                </div>

                                {/* Body */}

                                <div className="p-6">

                                    <h3 className="font-bold text-xl text-gray-800 line-clamp-1">

                                        {product.product_name}

                                    </h3>

                                    <div className="flex items-center gap-1 mt-3 text-yellow-400">

                                        ⭐ ⭐ ⭐ ⭐ ⭐

                                        <span className="text-gray-500 text-sm ml-2">

                                            (4.8)

                                        </span>

                                    </div>

                                    <div className="mt-5 flex justify-between items-center">

                                        <div>

                                            <p className="text-sm text-gray-500">

                                                Reward Points

                                            </p>

                                            <p className="text-2xl font-bold text-blue-600">

                                                {product.points_required}

                                            </p>

                                        </div>

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">

                                            {product.stock > 0 ? "In Stock" : "Out"}

                                        </span>

                                    </div>

                                    <div className="mt-6 flex gap-3">

                                        <Link
                                            to={`/products/${product.id}`}
                                            className="flex-1 text-center bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
                                        >

                                            Details

                                        </Link>

                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold"
                                        >

                                            Add Cart

                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* View All */}

                    <div className="text-center mt-16">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition"
                        >

                            View All Products →

                        </Link>

                    </div>

                </div>

            </section>

            {/* ================= NEW ARRIVALS ================= */}

            <section className="bg-white py-24">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-14">

                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            JUST ARRIVED
                        </span>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                            New Arrivals
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                            Explore the latest products recently added to our store.
                        </p>

                        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                    </div>

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {newArrivals.map((product) => (

                            <div
                                key={product.id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
                            >

                                {/* Image */}

                                <div className="relative h-64 bg-gray-100 flex items-center justify-center overflow-hidden">

                                    <span className="absolute top-4 left-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full">

                                        NEW

                                    </span>

                                    <button
                                        onClick={() => handleWishlistToggle(product.id)}
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center transition"
                                    >
                                        <FaHeart
                                            className={`text-xl ${wishlistIds.includes(product.id)
                                                ? "text-red-500"
                                                : "text-gray-400 hover:text-red-500"
                                                }`}
                                        />
                                    </button>

                                    <img
                                        src={`http://localhost:5000/uploads/${product.image}`}
                                        alt={product.product_name}
                                        className="w-44 h-44 object-contain group-hover:scale-110 transition duration-500"
                                    />

                                </div>

                                {/* Body */}

                                <div className="p-6">

                                    <h3 className="font-bold text-xl text-gray-800 line-clamp-1">

                                        {product.product_name}

                                    </h3>

                                    <div className="flex items-center gap-1 mt-3 text-yellow-400">

                                        ⭐ ⭐ ⭐ ⭐ ⭐

                                        <span className="text-gray-500 text-sm ml-2">

                                            (4.9)

                                        </span>

                                    </div>

                                    <div className="mt-5 flex justify-between items-center">

                                        <div>

                                            <p className="text-sm text-gray-500">

                                                Reward Points

                                            </p>

                                            <p className="text-2xl font-bold text-blue-600">

                                                {product.points_required}

                                            </p>

                                        </div>

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">

                                            {product.stock > 0 ? "In Stock" : "Out"}

                                        </span>

                                    </div>

                                    <div className="mt-6 flex gap-3">

                                        <Link
                                            to={`/products/${product.id}`}
                                            className="flex-1 text-center bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
                                        >

                                            Details

                                        </Link>

                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold"
                                        >

                                            Add Cart

                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="text-center mt-16">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition"
                        >

                            View All Products →

                        </Link>

                    </div>

                </div>

            </section>

            {/* ================= BEST SELLERS ================= */}

            <section className="bg-gradient-to-b from-gray-50 to-white py-24">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-14">

                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            TRENDING NOW
                        </span>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                            Best Sellers
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                            Most redeemed products loved by our customers.
                        </p>

                        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                    </div>

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {bestSellers.map((product) => (

                            <div
                                key={product.id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
                            >

                                {/* Image */}

                                <div className="relative h-64 bg-gray-100 flex items-center justify-center overflow-hidden">

                                    <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs px-3 py-1 rounded-full">

                                        BEST SELLER

                                    </span>

                                    <button
                                        onClick={() => handleWishlistToggle(product.id)}
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center transition"
                                    >
                                        <FaHeart
                                            className={`text-xl ${wishlistIds.includes(product.id)
                                                ? "text-red-500"
                                                : "text-gray-400 hover:text-red-500"
                                                }`}
                                        />
                                    </button>
                                    <img
                                        src={`http://localhost:5000/uploads/${product.image}`}
                                        alt={product.product_name}
                                        className="w-44 h-44 object-contain group-hover:scale-110 transition duration-500"
                                    />

                                </div>

                                {/* Body */}

                                <div className="p-6">

                                    <h3 className="font-bold text-xl text-gray-800 line-clamp-1">

                                        {product.product_name}

                                    </h3>

                                    <div className="flex items-center gap-1 mt-3 text-yellow-400">

                                        ⭐ ⭐ ⭐ ⭐ ⭐

                                        <span className="text-gray-500 text-sm ml-2">

                                            (5.0)

                                        </span>

                                    </div>

                                    <div className="mt-5 flex justify-between items-center">

                                        <div>

                                            <p className="text-sm text-gray-500">

                                                Reward Points

                                            </p>

                                            <p className="text-2xl font-bold text-blue-600">

                                                {product.points_required}

                                            </p>

                                        </div>

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">

                                            {product.stock > 0 ? "In Stock" : "Out"}

                                        </span>

                                    </div>

                                    <div className="mt-6 flex gap-3">

                                        <Link
                                            to={`/products/${product.id}`}
                                            className="flex-1 text-center bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
                                        >

                                            Details

                                        </Link>

                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold"
                                        >

                                            Add Cart

                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="text-center mt-16">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition"
                        >

                            View All Products →

                        </Link>

                    </div>

                </div>

            </section>

            {/* ================= WHY CHOOSE US ================= */}

            <section className="bg-white py-24">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">

                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            WHY CHOOSE US
                        </span>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                            Shopping Made Better
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                            Enjoy a seamless shopping experience with reward points,
                            premium products and secure checkout.
                        </p>

                        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                        <div className="bg-blue-50 rounded-3xl p-8 text-center hover:shadow-xl transition">

                            <div className="w-16 h-16 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl">

                                <FaShippingFast />

                            </div>

                            <h3 className="text-xl font-bold mt-6">

                                Fast Delivery

                            </h3>

                            <p className="text-gray-600 mt-3">

                                Quick and reliable doorstep delivery across India.

                            </p>

                        </div>

                        <div className="bg-green-50 rounded-3xl p-8 text-center hover:shadow-xl transition">

                            <div className="w-16 h-16 mx-auto rounded-full bg-green-600 text-white flex items-center justify-center text-3xl">

                                <FaGift />

                            </div>

                            <h3 className="text-xl font-bold mt-6">

                                Reward Points

                            </h3>

                            <p className="text-gray-600 mt-3">

                                Redeem exciting products using your earned reward points.

                            </p>

                        </div>

                        <div className="bg-yellow-50 rounded-3xl p-8 text-center hover:shadow-xl transition">

                            <div className="w-16 h-16 mx-auto rounded-full bg-yellow-500 text-white flex items-center justify-center text-3xl">

                                <FaShieldAlt />

                            </div>

                            <h3 className="text-xl font-bold mt-6">

                                Secure Shopping

                            </h3>

                            <p className="text-gray-600 mt-3">

                                Safe payments and secure authentication for every user.

                            </p>

                        </div>

                        <div className="bg-purple-50 rounded-3xl p-8 text-center hover:shadow-xl transition">

                            <div className="w-16 h-16 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center text-3xl">

                                <FaShoppingBag />

                            </div>

                            <h3 className="text-xl font-bold mt-6">

                                Premium Products

                            </h3>

                            <p className="text-gray-600 mt-3">

                                Choose from thousands of quality products in every category.

                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= CUSTOMER REVIEWS ================= */}
            <section className="bg-gray-50 py-24">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">

                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            TESTIMONIALS
                        </span>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-3">
                            What Our Customers Say
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
                            Hear from our happy customers who have redeemed amazing products using
                            their reward points.
                        </p>

                        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>

                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">

                        <div className="bg-white rounded-3xl shadow-lg p-8">

                            <div className="text-yellow-400 text-xl">

                                ⭐⭐⭐⭐⭐

                            </div>

                            <p className="mt-6 text-gray-600 leading-7">

                                Excellent shopping experience. The reward point system is amazing and very easy to use.

                            </p>

                            <div className="flex items-center mt-8">

                                <img
                                    src="https://i.pravatar.cc/80?img=12"
                                    className="w-14 h-14 rounded-full"
                                    alt="Customer"
                                />

                                <div className="ml-4">

                                    <h4 className="font-bold">

                                        Rahul Sharma

                                    </h4>

                                    <p className="text-gray-500 text-sm">

                                        Verified Customer

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="bg-white rounded-3xl shadow-lg p-8">

                            <div className="text-yellow-400 text-xl">

                                ⭐⭐⭐⭐⭐

                            </div>

                            <p className="mt-6 text-gray-600 leading-7">

                                Great collection and premium quality products. Delivery was super fast.

                            </p>

                            <div className="flex items-center mt-8">

                                <img
                                    src="https://i.pravatar.cc/80?img=24"
                                    className="w-14 h-14 rounded-full"
                                    alt="Customer"
                                />

                                <div className="ml-4">

                                    <h4 className="font-bold">

                                        Priya Singh

                                    </h4>

                                    <p className="text-gray-500 text-sm">

                                        Verified Customer

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="bg-white rounded-3xl shadow-lg p-8">

                            <div className="text-yellow-400 text-xl">

                                ⭐⭐⭐⭐⭐

                            </div>

                            <p className="mt-6 text-gray-600 leading-7">

                                One of the best reward-based shopping platforms I've used. Highly recommended.

                            </p>

                            <div className="flex items-center mt-8">

                                <img
                                    src="https://i.pravatar.cc/80?img=32"
                                    className="w-14 h-14 rounded-full"
                                    alt="Customer"
                                />

                                <div className="ml-4">

                                    <h4 className="font-bold">

                                        Amit Verma

                                    </h4>

                                    <p className="text-gray-500 text-sm">

                                        Verified Customer

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>
        </>

    );

};

export default Home;










