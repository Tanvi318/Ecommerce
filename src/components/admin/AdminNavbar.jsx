import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminNavbar = () => {

    const navigate = useNavigate();

    const { logout } = useAuth();


    const handleLogout = () => {

        logout();

        navigate("/login");

    };


    return (

        <nav className="
            bg-white
            shadow-sm
            px-6
            py-4
            flex
            justify-end
            items-center
        ">

            <button
                onClick={handleLogout}
                className="
                    bg-red-500
                    text-white
                    px-4
                    py-2
                    rounded
                    hover:bg-red-600
                    transition
                "
            >

                Logout

            </button>

        </nav>

    );

};

export default AdminNavbar;

