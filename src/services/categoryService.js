import api from "./api";

// Get Categories 

export const getCategories = async (search = "") => {

    const response = await api.get(
        "/categories",
        {
            params: {
                search
            }
        }
    );

    return response.data;
};

// Add Category

export const addCategory = async (category_name) => {

    const response = await api.post(
        "/categories",
        {
            category_name
        }
    );

    return response.data;
};


// Update Category

export const updateCategory = async (
    id,
    category_name
) => {

    const response = await api.put(
        `/categories/${id}`,
        {
            category_name
        }
    );

    return response.data;
};


// Delete Category

export const deleteCategory = async (id) => {

    const response = await api.delete(
        `/categories/${id}`
    );

    return response.data;
};