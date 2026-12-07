import api from "./api";


// ==================================================
// USER PROFILE
// ==================================================

// Get Logged-in User Profile
export const getProfile = async () => {

    const response = await api.get("/users/profile");

    return response.data;

};


// Update User Profile
export const updateProfile = async (name, email) => {

    const response = await api.put(
        "/users/profile",
        {
            name,
            email
        }
    );

    return response.data;

};


// Change Password
export const changePassword = async (
    oldPassword,
    newPassword
) => {

    const response = await api.put(
        "/users/change-password",
        {
            oldPassword,
            newPassword
        }
    );

    return response.data;

};


// Upload Profile Image
export const uploadProfileImage = async (image) => {

    const formData = new FormData();

    formData.append("image", image);

    const response = await api.put(
        "/users/profile-image",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;

};


// ==================================================
// ADMIN - USER MANAGEMENT
// ==================================================

// Get All Users
export const getUsers = async ({
    search = "",
    page = 1,
    limit = 10
} = {}) => {

    const response = await api.get(
        "/users/admin/all",
        {
            params: {
                search,
                page,
                limit
            }
        }
    );

    return response.data;

};


// Get Single User Details
export const getUserDetails = async (id) => {

    const response = await api.get(
        `/users/admin/${id}`
    );

    return response.data;

};


// Update User Role
export const updateUserRole = async (
    id,
    role
) => {

    const response = await api.put(
        `/users/admin/role/${id}`,
        {
            role
        }
    );

    return response.data;

};


// Delete User
export const deleteUser = async (id) => {

    const response = await api.delete(
        `/users/admin/${id}`
    );

    return response.data;

};

