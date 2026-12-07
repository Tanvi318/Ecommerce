import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkout } from "../../services/orderService";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);

      const response = await checkout();

      toast.success(response.message);

      navigate("/orders");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Checkout Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">

      <div className="bg-white rounded-2xl shadow-lg p-10">

        <h1 className="text-4xl font-bold text-center mb-6">
          Checkout
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Click the button below to place your order using your reward points.
        </p>

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="w-full bg-green-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

      </div>

    </div>
  );
};

export default Checkout;