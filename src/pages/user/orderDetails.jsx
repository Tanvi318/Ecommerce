import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrderDetails } from "../../services/orderService";
import { FaArrowLeft, FaGift } from "react-icons/fa";

const OrderDetails = () => {

    const { id } = useParams();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrderDetails();
    }, []);

    const fetchOrderDetails = async () => {

    try {

        console.log("Order ID:", id);

        const response = await getOrderDetails(id);

        console.log("API Response:", response);

        setItems(response.data);

    } catch (error) {

        console.log("Error:", error);

        console.log(error.response);

    } finally {

        setLoading(false);

    }

};

    if (loading) {

        return (

            <div className="text-center py-24 text-2xl font-semibold">
                Loading Order...
            </div>

        );

    }

    if (items.length === 0) {

        return (

            <div className="text-center py-24">

                <h2 className="text-3xl font-bold">
                    Order Not Found
                </h2>

                <Link
                    to="/orders"
                    className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                    Back to Orders
                </Link>

            </div>

        );

    }

    const grandTotal = items.reduce(
        (sum, item) => sum + item.total_points,
        0
    );

    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            <div className="flex justify-between items-center mb-10">

                <h1 className="text-4xl font-bold">
                    Order Details
                </h1>

                <Link
                    to="/orders"
                    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                >
                    <FaArrowLeft />
                    Back
                </Link>

            </div>

            <div className="space-y-8">

                {items.map((item) => (

                    <div
                        key={item.id}
                        className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-8"
                    >

                        <div className="w-full md:w-72 h-72 bg-gray-100 rounded-xl flex items-center justify-center p-5">

                            <img
                                src={`http://localhost:5000/uploads/${item.image}`}
                                alt={item.product_name}
                                className="max-h-full max-w-full object-contain"
                            />

                        </div>

                        <div className="flex-1">

                            <h2 className="text-3xl font-bold">
                                {item.product_name}
                            </h2>

                            <p className="text-gray-600 mt-4">
                                {item.description}
                            </p>

                            <div className="grid grid-cols-2 gap-6 mt-8">

                                <div className="bg-gray-100 rounded-xl p-4">

                                    <p className="text-gray-500">
                                        Quantity
                                    </p>

                                    <h3 className="text-2xl font-bold mt-2">
                                        {item.quantity}
                                    </h3>

                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">

                                    <p className="text-gray-500">
                                        Points / Item
                                    </p>

                                    <h3 className="text-2xl font-bold mt-2 text-blue-600">
                                        {item.points_required}
                                    </h3>

                                </div>

                            </div>

                            <div className="mt-8">

                                <span className="inline-flex items-center gap-3 bg-green-100 text-green-700 px-5 py-3 rounded-full font-semibold">

                                    <FaGift />

                                    Total : {item.total_points} Points

                                </span>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            <div className="mt-10 bg-white rounded-2xl shadow-lg p-8 flex justify-between items-center">

                <div>

                    <h2 className="text-2xl font-bold">
                        Grand Total
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Reward Points Redeemed
                    </p>

                </div>

                <div className="text-4xl font-bold text-blue-600">

                    {grandTotal} Points

                </div>

            </div>

        </div>

    );

};

export default OrderDetails;