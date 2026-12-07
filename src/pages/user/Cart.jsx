import { useEffect, useState } from "react";
import {
  getCart,
  updateCart,
  deleteCartItem,
} from "../../services/cartService";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaTrashAlt } from "react-icons/fa";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const { loadCart } = useCart();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);

      const response = await getCart();

      setCart(response.data);
      setGrandTotal(response.grand_total);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const increaseQuantity = async (item) => {
    try {
      await updateCart(item.id, item.quantity + 1);

      await fetchCart();
      await loadCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  const decreaseQuantity = async (item) => {
    if (item.quantity === 1) return;

    try {
      await updateCart(item.id, item.quantity - 1);

      await fetchCart();
      await loadCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  const removeItem = async (id) => {
    try {
      await deleteCartItem(id);

toast.success("Item removed");

await fetchCart();
await loadCart();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-24 text-2xl font-semibold">
        Loading your cart...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-10">
        My Cart
      </h1>

      {cart.length === 0 ? (

        <div className="flex flex-col items-center justify-center py-24">

          <div className="text-7xl">
            🛒
          </div>

          <h2 className="text-3xl font-bold mt-5">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-3">
            Looks like you haven't added anything yet.
          </p>

          <Link
            to="/products"
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Continue Shopping
          </Link>

        </div>

      ) : (

        <>
          <div className="space-y-6">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 flex flex-col md:flex-row items-center gap-6"
              >

                {/* Product Image */}
                <img
                  src={`http://localhost:5000/uploads/${item.image}`}
                  alt={item.product_name}
                  className="w-36 h-36 object-contain bg-gray-100 rounded-lg p-3"
                />

                {/* Product Details */}
                <div className="flex-1">

                  <h2 className="text-2xl font-semibold">
                    {item.product_name}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {item.description}
                  </p>

                  <p className="text-blue-600 font-bold mt-3">
                    {item.points_required} Points
                  </p>

                  {/* Stock Warning */}
                  {item.stock <= 2 && item.stock > 0 && (
                    <p className="mt-2 text-orange-500 font-semibold">
                      ⚠ Only {item.stock} left in stock
                    </p>
                  )}

                  {item.stock === 0 && (
                    <p className="mt-2 text-red-600 font-bold">
                      🔴 Out of Stock
                    </p>
                  )}

                  {/* Quantity */}
                  <div className="mt-5">

                    <p className="text-gray-700 font-medium mb-2">
                      Quantity
                    </p>

                    <div className="flex items-center gap-4">

                      <button
                        onClick={() => decreaseQuantity(item)}
                        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg font-bold"
                      >
                        -
                      </button>

                      <span className="text-lg font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item)}
                        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg font-bold"
                      >
                        +
                      </button>

                    </div>

                  </div>

                </div>

                {/* Right Side */}
                <div className="text-right">

                  <p className="text-lg text-gray-500">
                    Total
                  </p>

                  <p className="text-2xl font-bold text-green-600">
                    {item.total_points} Points
                  </p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-5 flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    <FaTrashAlt />
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="mt-10 bg-white rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">

              <span className="text-gray-600">
                Total Items
              </span>

              <span className="font-semibold">
                {cart.length}
              </span>

            </div>

            <div className="flex justify-between border-b pb-5">

              <span className="text-gray-600">
                Grand Total
              </span>

              <span className="text-3xl font-bold text-blue-600">
                {grandTotal} Points
              </span>

            </div>

            <Link
              to="/checkout"
              className="block mt-6 w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-lg font-semibold transition"
            >
              Proceed to Checkout
            </Link>

          </div>

        </>

      )}

    </div>
  );
};

export default Cart;