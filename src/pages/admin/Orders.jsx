import { useEffect, useState } from "react";
import {
    getAllOrders,
    updateOrderStatus,
} from "../../services/adminOrderService";
import { toast } from "react-toastify";

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const response = await getAllOrders();

            setOrders(response.data);

        } catch (error) {

            console.log(error);
            toast.error("Failed to load orders");

        } finally {

            setLoading(false);

        }

    };

    const handleStatusChange = async (id, status) => {

        try {

            const response = await updateOrderStatus(id, status);

            toast.success(response.message);

            fetchOrders();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update status"
            );

        }

    };

    const getStatusColor = (status) => {

        switch (status) {

            case "Pending":
                return "bg-yellow-100 text-yellow-700";

            case "Processing":
                return "bg-blue-100 text-blue-700";

            case "Delivered":
                return "bg-green-100 text-green-700";

            case "Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";

        }

    };

    if (loading) {

        return (

            <div className="text-center py-20 text-2xl font-semibold">
                Loading Orders...
            </div>

        );

    }

    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-4xl font-bold mb-8">
                Manage Orders
            </h1>

            <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">

                <table className="min-w-full">

                    <thead className="bg-blue-600 text-white">

                        <tr>

                            <th className="px-6 py-4 text-left">
                                Order ID
                            </th>

                            <th className="px-6 py-4 text-left">
                                Customer
                            </th>

                            <th className="px-6 py-4 text-left">
                                Email
                            </th>

                            <th className="px-6 py-4 text-center">
                                Points
                            </th>

                            <th className="px-6 py-4 text-center">
                                Status
                            </th>

                            <th className="px-6 py-4 text-center">
                                Change Status
                            </th>

                            <th className="px-6 py-4 text-center">
                                Date
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {orders.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center py-10"
                                >
                                    No Orders Found
                                </td>

                            </tr>

                        ) : (

                            orders.map((order) => (

                                <tr
                                    key={order.id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="px-6 py-5 font-semibold">

                                        #{order.id}

                                    </td>

                                    <td className="px-6 py-5">

                                        {order.name}

                                    </td>

                                    <td className="px-6 py-5">

                                        {order.email}

                                    </td>

                                    <td className="px-6 py-5 text-center font-bold text-blue-600">

                                        {order.total_points}

                                    </td>

                                    <td className="px-6 py-5 text-center">

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
                                        >

                                            {order.status}

                                        </span>

                                    </td>

                                    <td className="px-6 py-5 text-center">

                                        <select
                                            value={order.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                            className="border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                        >

                                            <option value="Pending">
                                                Pending
                                            </option>

                                            <option value="Processing">
                                                Processing
                                            </option>

                                            <option value="Delivered">
                                                Delivered
                                            </option>

                                            <option value="Cancelled">
                                                Cancelled
                                            </option>

                                        </select>

                                    </td>

                                    <td className="px-6 py-5 text-center">

                                        {new Date(
                                            order.created_at
                                        ).toLocaleDateString()}

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default Orders;