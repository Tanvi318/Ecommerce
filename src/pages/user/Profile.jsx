import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    User,
    Mail,
    Star,
    Package,
    Heart,
    Pencil,
    Camera,
    Lock,
    X
} from "lucide-react";
import { toast } from "react-toastify";

import {
    getProfile,
    updateProfile,
    changePassword,
    uploadProfileImage
} from "../../services/userService";

const Profile = () => {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [showEditModal, setShowEditModal] = useState(false);

    const [showPasswordModal, setShowPasswordModal] =
        useState(false);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [oldPassword, setOldPassword] = useState("");

    const [newPassword, setNewPassword] = useState("");


    // ==========================
    // Fetch Profile
    // ==========================

    const fetchProfile = async () => {

        try {

            const response = await getProfile();

            setProfile(response.data);

            setName(response.data.name);

            setEmail(response.data.email);

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load profile"
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchProfile();

    }, []);


    // ==========================
    // Update Profile
    // ==========================

    const handleUpdateProfile = async (e) => {

        e.preventDefault();

        if (!name.trim() || !email.trim()) {

            toast.error(
                "Name and email are required"
            );

            return;

        }


        try {

            await updateProfile(
                name.trim(),
                email.trim()
            );

            toast.success(
                "Profile updated successfully"
            );

            setShowEditModal(false);

            fetchProfile();

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update profile"
            );

        }

    };


    // ==========================
    // Upload Profile Image
    // ==========================

    const handleImageUpload = async (e) => {

        const file = e.target.files[0];

        if (!file) {
            return;
        }


        try {

            const response =
                await uploadProfileImage(file);


            toast.success(
                "Profile image updated successfully"
            );


            setProfile((prev) => ({

                ...prev,

                profile_image: response.image

            }));

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to upload profile image"
            );

        }

    };


    // ==========================
    // Change Password
    // ==========================

    const handleChangePassword = async (e) => {

        e.preventDefault();


        if (!oldPassword || !newPassword) {

            toast.error(
                "Both password fields are required"
            );

            return;

        }


        try {

            await changePassword(
                oldPassword,
                newPassword
            );


            toast.success(
                "Password changed successfully"
            );


            setOldPassword("");

            setNewPassword("");

            setShowPasswordModal(false);


        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to change password"
            );

        }

    };


    // ==========================
    // Loading
    // ==========================

    if (loading) {

        return (

            <div className="
                min-h-[70vh]
                flex
                items-center
                justify-center
            ">

                <p className="
                    text-gray-500
                    text-lg
                ">

                    Loading profile...

                </p>

            </div>

        );

    }


    if (!profile) {

        return (

            <div className="
                min-h-[70vh]
                flex
                items-center
                justify-center
            ">

                <p className="text-gray-500">

                    Unable to load profile.

                </p>

            </div>

        );

    }


    // ==========================
    // Profile Image URL
    // ==========================

    const profileImage = profile.profile_image
        ? `http://localhost:5000/uploads/${profile.profile_image}`
        : null;


    return (

        <div className="
            max-w-5xl
            mx-auto
            px-6
            py-10
        ">


            {/* Page Heading */}

            <div className="mb-8">

                <h1 className="
                    text-3xl
                    font-bold
                    text-gray-800
                ">

                    My Profile

                </h1>

                <p className="
                    text-gray-500
                    mt-1
                ">

                    Manage your account information

                </p>

            </div>


            {/* Profile Header */}

            <div className="
                bg-white
                rounded-2xl
                shadow-md
                p-8
                mb-6
            ">


                <div className="
                    flex
                    flex-col
                    md:flex-row
                    items-center
                    gap-6
                ">


                    {/* Profile Image */}

                    <div className="relative">

                        {profileImage ? (

                            <img
                                src={profileImage}
                                alt="Profile"
                                className="
                                    w-32
                                    h-32
                                    rounded-full
                                    object-cover
                                    border-4
                                    border-gray-100
                                "
                            />

                        ) : (

                            <div className="
                                w-32
                                h-32
                                rounded-full
                                bg-gray-200
                                flex
                                items-center
                                justify-center
                            ">

                                <User
                                    size={55}
                                    className="text-gray-500"
                                />

                            </div>

                        )}


                        {/* Camera Button */}

                        <label className="
                            absolute
                            bottom-1
                            right-1
                            bg-blue-600
                            text-white
                            p-2
                            rounded-full
                            cursor-pointer
                            hover:bg-blue-700
                        ">

                            <Camera size={18} />

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={
                                    handleImageUpload
                                }
                            />

                        </label>

                    </div>


                    {/* User Info */}

                    <div className="flex-1 text-center md:text-left">

                        <h2 className="
                            text-2xl
                            font-bold
                            text-gray-800
                        ">

                            {profile.name}

                        </h2>

                        <p className="
                            text-gray-500
                            flex
                            items-center
                            justify-center
                            md:justify-start
                            gap-2
                            mt-2
                        ">

                            <Mail size={17} />

                            {profile.email}

                        </p>

                        <span className="
                            inline-block
                            mt-3
                            bg-blue-100
                            text-blue-700
                            px-4
                            py-1
                            rounded-full
                            text-sm
                            font-medium
                        ">

                            {profile.role === "admin"
                                ? "Administrator"
                                : "Customer"
                            }

                        </span>

                    </div>


                    {/* Edit Button */}

                    <button

                        onClick={() => {

                            setName(profile.name);

                            setEmail(profile.email);

                            setShowEditModal(true);

                        }}

                        className="
                            bg-blue-600
                            text-white
                            px-5
                            py-3
                            rounded-lg
                            flex
                            items-center
                            gap-2
                            hover:bg-blue-700
                        "

                    >

                        <Pencil size={18} />

                        Edit Profile

                    </button>


                </div>


            </div>


            {/* Stats */}

            <div className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-6
                mb-6
            ">


                {/* Reward Points */}

                <div className="
                    bg-white
                    rounded-2xl
                    shadow-md
                    p-6
                ">

                    <div className="
                        flex
                        items-center
                        gap-4
                    ">

                        <div className="
                            bg-yellow-100
                            p-3
                            rounded-xl
                        ">

                            <Star
                                className="text-yellow-600"
                                size={25}
                            />

                        </div>

                        <div>

                            <p className="
                                text-gray-500
                                text-sm
                            ">

                                Reward Points

                            </p>

                            <h3 className="
                                text-2xl
                                font-bold
                                text-gray-800
                            ">

                                {profile.points}

                            </h3>

                        </div>

                    </div>

                </div>


                {/* Orders */}

                <Link
                    to="/orders"
                    className="
                        bg-white
                        rounded-2xl
                        shadow-md
                        p-6
                        hover:shadow-lg
                        transition
                    "
                >

                    <div className="
                        flex
                        items-center
                        gap-4
                    ">

                        <div className="
                            bg-blue-100
                            p-3
                            rounded-xl
                        ">

                            <Package
                                className="text-blue-600"
                                size={25}
                            />

                        </div>

                        <div>

                            <p className="
                                text-gray-500
                                text-sm
                            ">

                                Orders

                            </p>

                            <h3 className="
                                text-lg
                                font-bold
                                text-gray-800
                            ">

                                View My Orders

                            </h3>

                        </div>

                    </div>

                </Link>


                {/* Wishlist */}

                <Link
                    to="/wishlist"
                    className="
                        bg-white
                        rounded-2xl
                        shadow-md
                        p-6
                        hover:shadow-lg
                        transition
                    "
                >

                    <div className="
                        flex
                        items-center
                        gap-4
                    ">

                        <div className="
                            bg-red-100
                            p-3
                            rounded-xl
                        ">

                            <Heart
                                className="text-red-500"
                                size={25}
                            />

                        </div>

                        <div>

                            <p className="
                                text-gray-500
                                text-sm
                            ">

                                Wishlist

                            </p>

                            <h3 className="
                                text-lg
                                font-bold
                                text-gray-800
                            ">

                                View Wishlist

                            </h3>

                        </div>

                    </div>

                </Link>


            </div>


            {/* Account Information */}

            <div className="
                bg-white
                rounded-2xl
                shadow-md
                p-8
                mb-6
            ">


                <div className="
                    flex
                    justify-between
                    items-center
                    mb-6
                ">

                    <h2 className="
                        text-xl
                        font-bold
                        text-gray-800
                    ">

                        Account Information

                    </h2>

                    <button

                        onClick={() =>
                            setShowPasswordModal(true)
                        }

                        className="
                            text-blue-600
                            hover:text-blue-800
                            flex
                            items-center
                            gap-2
                            font-medium
                        "

                    >

                        <Lock size={17} />

                        Change Password

                    </button>

                </div>


                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-6
                ">


                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                            mb-1
                        ">

                            Full Name

                        </p>

                        <p className="
                            font-medium
                            text-gray-800
                        ">

                            {profile.name}

                        </p>

                    </div>


                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                            mb-1
                        ">

                            Email Address

                        </p>

                        <p className="
                            font-medium
                            text-gray-800
                        ">

                            {profile.email}

                        </p>

                    </div>


                </div>


            </div>


            {/* Edit Profile Modal */}

            {showEditModal && (

                <div className="
                    fixed
                    inset-0
                    bg-black/50
                    flex
                    items-center
                    justify-center
                    z-50
                    px-4
                ">


                    <div className="
                        bg-white
                        rounded-2xl
                        shadow-xl
                        w-full
                        max-w-md
                        p-6
                    ">


                        <div className="
                            flex
                            justify-between
                            items-center
                            mb-6
                        ">

                            <h2 className="
                                text-xl
                                font-bold
                            ">

                                Edit Profile

                            </h2>


                            <button
                                onClick={() =>
                                    setShowEditModal(false)
                                }
                            >

                                <X size={22} />

                            </button>

                        </div>


                        <form
                            onSubmit={
                                handleUpdateProfile
                            }
                            className="space-y-4"
                        >


                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    mb-2
                                ">

                                    Name

                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "
                                />

                            </div>


                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    mb-2
                                ">

                                    Email

                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "
                                />

                            </div>


                            <button
                                type="submit"
                                className="
                                    w-full
                                    bg-blue-600
                                    text-white
                                    py-3
                                    rounded-lg
                                    hover:bg-blue-700
                                "
                            >

                                Save Changes

                            </button>


                        </form>


                    </div>

                </div>

            )}


            {/* Change Password Modal */}

            {showPasswordModal && (

                <div className="
                    fixed
                    inset-0
                    bg-black/50
                    flex
                    items-center
                    justify-center
                    z-50
                    px-4
                ">


                    <div className="
                        bg-white
                        rounded-2xl
                        shadow-xl
                        w-full
                        max-w-md
                        p-6
                    ">


                        <div className="
                            flex
                            justify-between
                            items-center
                            mb-6
                        ">

                            <h2 className="
                                text-xl
                                font-bold
                            ">

                                Change Password

                            </h2>


                            <button
                                onClick={() =>
                                    setShowPasswordModal(false)
                                }
                            >

                                <X size={22} />

                            </button>

                        </div>


                        <form
                            onSubmit={
                                handleChangePassword
                            }
                            className="space-y-4"
                        >


                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    mb-2
                                ">

                                    Current Password

                                </label>

                                <input
                                    type="password"
                                    value={oldPassword}
                                    onChange={(e) =>
                                        setOldPassword(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "
                                />

                            </div>


                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    mb-2
                                ">

                                    New Password

                                </label>

                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "
                                />

                            </div>


                            <button
                                type="submit"
                                className="
                                    w-full
                                    bg-blue-600
                                    text-white
                                    py-3
                                    rounded-lg
                                    hover:bg-blue-700
                                "
                            >

                                Change Password

                            </button>


                        </form>


                    </div>

                </div>

            )}


        </div>

    );

};

export default Profile;

