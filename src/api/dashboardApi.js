import axiosInstance from "./axiosInstance";

// Dashboard Summary
export const getDashboard = () => {
    return axiosInstance.get("/admin/dashboard");
};

// Recent Orders
export const getRecentOrders = () => {
    return axiosInstance.get("/admin/dashboard/recent-orders");
};

// Low Stock Products
export const getLowStockProducts = () => {
    return axiosInstance.get("/admin/dashboard/low-stock");
};

// Recent Users
export const getRecentUsers = () => {
    return axiosInstance.get("/admin/dashboard/recent-users");
};

// Monthly Orders
export const getMonthlyOrders = () => {
    return axiosInstance.get("/admin/dashboard/monthly-orders");
};

// Monthly Users
export const getMonthlyUsers = () => {
    return axiosInstance.get("/admin/dashboard/monthly-users");
};

// Top Categories
export const getTopCategories = () => {
    return axiosInstance.get("/admin/dashboard/top-categories");
};

// Top Users
export const getTopUsers = () => {
    return axiosInstance.get("/admin/dashboard/top-users");
};

//get Order Status
export const getOrderStatus = () => {
    return axiosInstance.get("/admin/dashboard/order-status");
};

// Top Redeemed Products
export const getTopRedeemedProducts = () => {
    return axiosInstance.get("/admin/dashboard/top-redeemed-products");
};