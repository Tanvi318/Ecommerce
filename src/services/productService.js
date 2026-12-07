import api from "./api";

export const getProducts = async ({
    search = "",
    category = "",
    sort = "",
    page = 1,
    limit = 1000,
} = {}) => {

    const response = await api.get("/products", {
        params: {
            search,
            category,
            sort,
            page,
            limit,
        },
    });

    return response.data;
};

// Featured Products
export const getFeaturedProducts = async () => {
    const response = await api.get("/products/featured");
    return response.data;
};

// New Arrivals
export const getNewArrivals = async () => {
    const response = await api.get("/products/new-arrivals");
    return response.data;
};

// Best Sellers
export const getBestSellers = async () => {
    const response = await api.get("/products/best-sellers");
    return response.data;
};

// Add Product
export const addProduct = async (formData) => {

    const response = await api.post(
        "/products",
        formData,
        {
            headers:{
                "Content-Type":"multipart/form-data"
            }
        }
    );

    return response.data;

};



// Update Product
export const updateProduct = async (id, formData) => {

    const response = await api.put(
        `/products/${id}`,
        formData,
        {
            headers:{
                "Content-Type":"multipart/form-data"
            }
        }
    );

    return response.data;

};



// Delete Product
export const deleteProduct = async (id) => {

    const response = await api.delete(
        `/products/${id}`
    );

    return response.data;

};