import { useEffect, useState } from "react";
import { getOrders } from "../../services/orderService";
import { Link } from "react-router-dom";

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const response = await getOrders();

            setOrders(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {
        return (
            <div className="text-center py-24 text-2xl font-semibold">
                Loading Orders...
            </div>
        );
    }

    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-4xl font-bold text-center mb-10">
                My Orders
            </h1>

            {orders.length === 0 ? (

                <div className="flex flex-col items-center justify-center py-24">

                    <div className="text-7xl">
                        📦
                    </div>

                    <h2 className="text-3xl font-bold mt-5">
                        No Orders Yet
                    </h2>

                    <p className="text-gray-500 mt-3">
                        You haven't placed any orders.
                    </p>

                    <Link
                        to="/products"
                        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >
                        Start Shopping
                    </Link>

                </div>

            ) : (

                <div className="space-y-6">

                    {orders.map((order) => (

                        <div
                            key={order.id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col lg:flex-row justify-between items-center gap-6"
                        >

                            <div>

                                <h2 className="text-2xl font-bold">
                                    Order #{order.id}
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    {new Date(order.created_at).toLocaleString()}
                                </p>

                            </div>

                            <div className="text-center">

                                <p className="text-gray-500">
                                    Total Reward Points
                                </p>

                                <p className="text-3xl font-bold text-blue-600">
                                    {order.total_points}
                                </p>

                            </div>

                            <div>

                                <span
                                    className={`px-5 py-2 rounded-full text-white font-semibold
                                    ${
                                        order.status === "Pending"
                                            ? "bg-yellow-500"
                                            : order.status === "Processing"
                                            ? "bg-blue-500"
                                            : order.status === "Delivered"
                                            ? "bg-green-600"
                                            : "bg-red-500"
                                    }`}
                                >
                                    {order.status}
                                </span>

                            </div>

                            <div>

                                <Link
                                    to={`/orders/${order.id}`}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                                >
                                    View Details
                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Orders;