import api from "./api";

// Get All Orders
export const getAllOrders = async () => {
    const response = await api.get("/orders/admin/all");
    return response.data;
};

// Update Order Status
export const updateOrderStatus = async (id, status) => {
    const response = await api.put(`/orders/admin/status/${id}`, {
        status,
    });

    return response.data;
};