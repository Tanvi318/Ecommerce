import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

import {
    getWishlist,
    removeFromWishlist
} from "../../services/wishlistService";

import { addToCart } from "../../services/cartService";
import { useCart } from "../../context/CartContext";

const Wishlist = () => {

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const { loadCart } = useCart();

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {

        try {

            setLoading(true);

            const response = await getWishlist();

            setWishlist(response.data);

        } catch (error) {

            console.log(error);

            toast.error("Failed to load wishlist");

        } finally {

            setLoading(false);

        }

    };

    const handleRemove = async (productId) => {

        try {

            const response = await removeFromWishlist(productId);

            toast.success(response.message);

            setWishlist((prev) =>
                prev.filter(
                    (item) => item.product_id !== productId
                )
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to remove item"
            );

        }

    };

    const handleAddToCart = async (productId) => {

        try {

            const response = await addToCart(productId, 1);

            await loadCart();

            toast.success(response.message);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to add to cart"
            );

        }

    };

    if (loading) {

        return (

            <div className="text-center py-24 text-2xl font-semibold">

                Loading Wishlist...

            </div>

        );

    }

    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-4xl font-bold mb-10">

                My Wishlist ❤️

            </h1>

            {wishlist.length === 0 ? (

                <div className="flex flex-col items-center justify-center py-24">

                    <div className="text-7xl">

                        ❤️

                    </div>

                    <h2 className="text-3xl font-bold mt-5">

                        Your Wishlist is Empty

                    </h2>

                    <p className="text-gray-500 mt-3">

                        Save your favourite products here.

                    </p>

                    <Link
                        to="/products"
                        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
                    >

                        Continue Shopping

                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                    {wishlist.map((product) => (

                        <div
                            key={product.product_id}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition overflow-hidden"
                        >

                            <div className="relative h-64 bg-gray-100 flex items-center justify-center">

                                <button
                                    onClick={() =>
                                        handleRemove(product.product_id)
                                    }
                                    className="absolute top-4 right-4 bg-white p-3 rounded-full shadow hover:bg-red-100"
                                >

                                    <FaHeart className="text-red-500" />

                                </button>

                                <img
                                    src={`http://localhost:5000/uploads/${product.image}`}
                                    alt={product.product_name}
                                    className="max-h-full object-contain p-6"
                                />

                            </div>

                            <div className="p-5">

                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                                    {product.category_name}

                                </span>

                                <h2 className="text-2xl font-bold mt-4">

                                    {product.product_name}

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    {product.description}

                                </p>

                                <p className="text-green-600 font-bold mt-4">

                                    {product.points_required} Points

                                </p>

                                <div className="mt-4">

                                    {product.stock > 0 ? (

                                        <span className="text-green-600 font-semibold">

                                            🟢 In Stock

                                        </span>

                                    ) : (

                                        <span className="text-red-600 font-semibold">

                                            🔴 Out of Stock

                                        </span>

                                    )}

                                </div>

                                <div className="flex gap-3 mt-6">

                                    <Link
                                        to={`/products/${product.product_id}`}
                                        className="w-1/2 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                                    >

                                        Details

                                    </Link>

                                    <button
                                        onClick={() =>
                                            handleAddToCart(product.product_id)
                                        }
                                        className="w-1/2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                                    >

                                        Add Cart

                                    </button>

                                </div>

                                <button
                                    onClick={() =>
                                        handleRemove(product.product_id)
                                    }
                                    className="mt-5 w-full flex justify-center items-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg"
                                >

                                    <FaTrashAlt />

                                    Remove

                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Wishlist;