import api from "./api";

export const checkout = async () => {
    const response = await api.post("/orders/checkout");
    return response.data;
};

// Get Logged-in User Orders
export const getOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

// Get Order Details
export const getOrderDetails = async (orderId) => {
    const response = await api.get(`/orders/details/${orderId}`);
    return response.data;
};

