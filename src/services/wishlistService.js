import api from "./api";

// Add
export const addToWishlist = async (product_id) => {
    const response = await api.post("/wishlist", { product_id });
    return response.data;
};

// Get
export const getWishlist = async () => {
    const response = await api.get("/wishlist");
    return response.data;
};

// Remove
export const removeFromWishlist = async (product_id) => {
    const response = await api.delete(`/wishlist/product/${product_id}`);
    return response.data;
};