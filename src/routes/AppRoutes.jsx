import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// User Pages
import Home from "../pages/user/Home";
import Products from "../pages/user/Products";
import ProductDetails from "../pages/user/ProductDetails";
import Cart from "../pages/user/Cart";
import Checkout from "../pages/user/Checkout";
import Orders from "../pages/user/Orders";
import OrderDetails from "../pages/user/OrderDetails";
import Profile from "../pages/user/Profile";
import Wishlist from "../pages/user/Wishlist";

// Admin Pages
import Dashboard from "../pages/admin/Dashboard";
import Categories from "../pages/admin/Categories";
import ProductsAdmin from "../pages/admin/Products";
import OrdersAdmin from "../pages/admin/Orders";
import Users from "../pages/admin/Users";

// Route Guards
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

const AppRoutes = () => {
    return (
        <Routes>

            {/* ================= Public Routes ================= */}

            <Route
                path="/"
                element={
                    <MainLayout>
                        <Home />
                    </MainLayout>
                }
            />

            <Route
                path="/products"
                element={
                    <MainLayout>
                        <Products />
                    </MainLayout>
                }
            />

            <Route
                path="/products/:id"
                element={
                    <MainLayout>
                        <ProductDetails />
                    </MainLayout>
                }
            />

            {/* ================= Auth Routes ================= */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            {/* ================= Protected User Routes ================= */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/cart"
                    element={
                        <MainLayout>
                            <Cart />
                        </MainLayout>
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <MainLayout>
                            <Wishlist />
                        </MainLayout>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <MainLayout>
                            <Checkout />
                        </MainLayout>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <MainLayout>
                            <Orders />
                        </MainLayout>
                    }
                />

                <Route
                    path="/orders/:id"
                    element={
                        <MainLayout>
                            <OrderDetails />
                        </MainLayout>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <MainLayout>
                            <Profile />
                        </MainLayout>
                    }
                />

            </Route>

            {/* ================= Admin Routes ================= */}

            <Route element={<AdminRoute />}>

                <Route element={<AdminLayout />}>

                    <Route
                        path="/admin/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/admin/categories"
                        element={<Categories />}
                    />

                    <Route
                        path="/admin/products"
                        element={<ProductsAdmin />}
                    />

                    <Route
                        path="/admin/orders"
                        element={<OrdersAdmin />}
                    />

                    <Route
                        path="/admin/users"
                        element={<Users />}
                    />

                </Route>

            </Route>

        </Routes>
    );
};

export default AppRoutes;