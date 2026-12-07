import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import {
    FaHeart,
    FaShoppingBag,
    FaShoppingCart,
    FaClipboardList,
    FaUserCircle,
    FaSignOutAlt,
    FaBars,
    FaTimes
} from "react-icons/fa";


const Navbar = () => {

    const navigate = useNavigate();

    const { cartCount, setCartCount } = useCart();

    const { user, isAuthenticated, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);


    // ==========================
    // Logout
    // ==========================

    const handleLogout = () => {

        logout();

        setCartCount(0);

        setMenuOpen(false);

        navigate("/login");

    };


    // ==========================
    // Close Mobile Menu
    // ==========================

    const closeMenu = () => {

        setMenuOpen(false);

    };


    // ==========================
    // Navigation Link Styling
    // ==========================

    const navLinkClass = ({ isActive }) =>
        `relative text-white font-semibold text-lg transition-all duration-300
        ${
            isActive
                ? "after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[3px] after:bg-white"
                : "hover:text-blue-200"
        }`;


    // ==========================
    // Mobile Navigation Styling
    // ==========================

    const mobileNavLinkClass = ({ isActive }) =>
        `flex items-center gap-3 w-full px-4 py-3 rounded-lg font-semibold transition
        ${
            isActive
                ? "bg-white/20 text-white"
                : "text-white hover:bg-white/10"
        }`;


    return (

        <header
            className="
                sticky
                top-0
                z-50
                backdrop-blur-md
                bg-gradient-to-r
                from-blue-700
                via-blue-600
                to-indigo-700
                shadow-2xl
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >

                {/* ==========================
                    Main Navbar
                ========================== */}

                <div
                    className="
                        min-h-20
                        flex
                        items-center
                        justify-between
                        gap-3
                    "
                >


                    {/* ==========================
                        Logo
                    ========================== */}

                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="
                            flex
                            items-center
                            gap-2
                            sm:gap-3
                            group
                            flex-shrink-0
                        "
                    >

                        <div
                            className="
                                bg-white/20
                                p-2
                                sm:p-3
                                rounded-xl
                                group-hover:rotate-12
                                transition
                                duration-300
                            "
                        >

                            <FaShoppingBag
                                size={28}
                                className="text-white sm:w-8 sm:h-8"
                            />

                        </div>


                        <div>

                            <h1
                                className="
                                    text-xl
                                    sm:text-2xl
                                    md:text-3xl
                                    lg:text-4xl
                                    font-extrabold
                                    text-white
                                    tracking-wide
                                "
                            >

                                E-Commerce

                            </h1>

                        </div>

                    </Link>


                    {/* ==========================
                        Desktop Navigation
                    ========================== */}

                    <nav
                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-6
                            xl:gap-10
                        "
                    >

                        <NavLink
                            to="/"
                            className={navLinkClass}
                        >

                            Home

                        </NavLink>


                        <NavLink
                            to="/products"
                            className={navLinkClass}
                        >

                            Products

                        </NavLink>


                        <NavLink
                            to="/wishlist"
                            className="
                                flex
                                items-center
                                gap-2
                                text-white
                                hover:text-blue-200
                                font-semibold
                                transition
                            "
                        >

                            <FaHeart size={20} />

                            Wishlist

                        </NavLink>


                        <NavLink
                            to="/cart"
                            className="
                                flex
                                items-center
                                gap-2
                                text-white
                                hover:text-blue-200
                                font-semibold
                                transition
                            "
                        >

                            <FaShoppingCart size={22} />

                            Cart

                            <span
                                className="
                                    bg-white
                                    text-blue-700
                                    text-xs
                                    font-bold
                                    min-w-[24px]
                                    h-6
                                    rounded-full
                                    flex
                                    items-center
                                    justify-center
                                    shadow
                                "
                            >

                                {cartCount}

                            </span>

                        </NavLink>


                        <NavLink
                            to="/orders"
                            className="
                                flex
                                items-center
                                gap-2
                                text-white
                                hover:text-blue-200
                                font-semibold
                                transition
                            "
                        >

                            <FaClipboardList size={20} />

                            Orders

                        </NavLink>

                    </nav>


                    {/* ==========================
                        Desktop Right Side
                    ========================== */}

                    <div
                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-3
                            xl:gap-5
                        "
                    >


                        {/* Logged-in User */}

                        {isAuthenticated && (

                            <>

                                <div
                                    className="
                                        hidden
                                        lg:block
                                        h-8
                                        border-r
                                        border-white/30
                                    "
                                />


                                <Link
                                    to="/profile"
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        text-white
                                        hover:text-blue-200
                                        transition
                                        max-w-[180px]
                                    "
                                >

                                    <FaUserCircle
                                        size={36}
                                        className="flex-shrink-0"
                                    />


                                    <div className="hidden xl:block min-w-0">

                                        <p
                                            className="
                                                text-sm
                                                text-blue-100
                                            "
                                        >

                                            Welcome

                                        </p>


                                        <p
                                            className="
                                                font-semibold
                                                truncate
                                            "
                                        >

                                            {user?.name}

                                        </p>

                                    </div>


                                </Link>

                            </>

                        )}


                        {/* Login / Logout */}

                        {isAuthenticated ? (

                            <button
                                onClick={handleLogout}
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    bg-red-500
                                    hover:bg-red-600
                                    px-4
                                    xl:px-6
                                    py-3
                                    rounded-xl
                                    text-white
                                    font-semibold
                                    transition
                                    duration-300
                                    shadow-lg
                                    hover:scale-105
                                    whitespace-nowrap
                                "
                            >

                                <FaSignOutAlt />

                                Logout

                            </button>

                        ) : (

                            <Link
                                to="/login"
                                className="
                                    bg-white
                                    text-blue-700
                                    px-5
                                    xl:px-6
                                    py-3
                                    rounded-xl
                                    font-semibold
                                    hover:bg-gray-100
                                    transition
                                    whitespace-nowrap
                                "
                            >

                                Login

                            </Link>

                        )}

                    </div>


                    {/* ==========================
                        Mobile Menu Button
                    ========================== */}

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="
                            lg:hidden
                            text-white
                            text-2xl
                            p-2
                            rounded-lg
                            hover:bg-white/10
                            transition
                        "
                        aria-label="Toggle navigation menu"
                    >

                        {menuOpen ? (

                            <FaTimes />

                        ) : (

                            <FaBars />

                        )}

                    </button>


                </div>


                {/* ==========================
                    Mobile Menu
                ========================== */}

                {menuOpen && (

                    <div
                        className="
                            lg:hidden
                            border-t
                            border-white/20
                            py-4
                        "
                    >

                        <nav className="flex flex-col gap-2">


                            {/* Home */}

                            <NavLink
                                to="/"
                                onClick={closeMenu}
                                className={mobileNavLinkClass}
                            >

                                <FaShoppingBag />

                                Home

                            </NavLink>


                            {/* Products */}

                            <NavLink
                                to="/products"
                                onClick={closeMenu}
                                className={mobileNavLinkClass}
                            >

                                <FaShoppingBag />

                                Products

                            </NavLink>


                            {/* Wishlist */}

                            <NavLink
                                to="/wishlist"
                                onClick={closeMenu}
                                className={mobileNavLinkClass}
                            >

                                <FaHeart />

                                Wishlist

                            </NavLink>


                            {/* Cart */}

                            <NavLink
                                to="/cart"
                                onClick={closeMenu}
                                className={mobileNavLinkClass}
                            >

                                <FaShoppingCart />

                                <span>

                                    Cart

                                </span>


                                <span
                                    className="
                                        ml-auto
                                        bg-white
                                        text-blue-700
                                        text-xs
                                        font-bold
                                        min-w-[24px]
                                        h-6
                                        rounded-full
                                        flex
                                        items-center
                                        justify-center
                                    "
                                >

                                    {cartCount}

                                </span>

                            </NavLink>


                            {/* Orders */}

                            <NavLink
                                to="/orders"
                                onClick={closeMenu}
                                className={mobileNavLinkClass}
                            >

                                <FaClipboardList />

                                Orders

                            </NavLink>


                            {/* Profile */}

                            {isAuthenticated && (

                                <NavLink
                                    to="/profile"
                                    onClick={closeMenu}
                                    className={mobileNavLinkClass}
                                >

                                    <FaUserCircle />

                                    <span>

                                        {user?.name || "My Profile"}

                                    </span>

                                </NavLink>

                            )}


                            {/* Divider */}

                            <div
                                className="
                                    border-t
                                    border-white/20
                                    my-2
                                "
                            />


                            {/* Logout */}

                            {isAuthenticated ? (

                                <button
                                    onClick={handleLogout}
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        w-full
                                        px-4
                                        py-3
                                        rounded-lg
                                        bg-red-500
                                        hover:bg-red-600
                                        text-white
                                        font-semibold
                                        transition
                                        text-left
                                    "
                                >

                                    <FaSignOutAlt />

                                    Logout

                                </button>

                            ) : (

                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="
                                        flex
                                        items-center
                                        justify-center
                                        w-full
                                        px-4
                                        py-3
                                        rounded-lg
                                        bg-white
                                        text-blue-700
                                        font-semibold
                                        hover:bg-gray-100
                                        transition
                                    "
                                >

                                    Login

                                </Link>

                            )}

                        </nav>

                    </div>

                )}

            </div>

        </header>

    );

};


export default Navbar;

