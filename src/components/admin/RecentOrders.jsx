import { useEffect, useState } from "react";
import { getRecentOrders } from "../../api/dashboardApi";

const RecentOrders = () => {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchRecentOrders();
    }, []);

    const fetchRecentOrders = async () => {

        try {

            const response = await getRecentOrders();
            setOrders(response.data.recentOrders);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="bg-white rounded-lg shadow-md p-6 mt-8">

            <h2 className="text-xl font-semibold mb-4">
                Recent Orders
            </h2>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead>

                        <tr className="bg-gray-100">

                            <th className="px-4 py-3 text-left">
                                Order ID
                            </th>

                            <th className="px-4 py-3 text-left">
                                Customer
                            </th>

                            <th className="px-4 py-3 text-left">
                                Points
                            </th>

                            <th className="px-4 py-3 text-left">
                                Status
                            </th>

                            <th className="px-4 py-3 text-left">
                                Date
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {orders.length > 0 ? (

                            orders.map((order) => (

                                <tr
                                    key={order.order_id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="px-4 py-3">
                                        #{order.order_id}
                                    </td>

                                    <td className="px-4 py-3">
                                        {order.user_name}
                                    </td>

                                    <td className="px-4 py-3">
                                        {order.total_points}
                                    </td>

                                    <td className="px-4 py-3">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium
                                                ${
                                                    order.status === "Delivered"
                                                        ? "bg-green-100 text-green-700"
                                                        : order.status === "Pending"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-blue-100 text-blue-700"
                                                }`}
                                        >
                                            {order.status}
                                        </span>

                                    </td>

                                    <td className="px-4 py-3">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="5"
                                    className="text-center py-4"
                                >
                                    No Recent Orders
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default RecentOrders;