import { useEffect, useState } from "react";

import {
    Eye,
    Trash2
} from "lucide-react";

import {
    getUsers,
    getUserDetails,
    updateUserRole,
    deleteUser
} from "../../services/userService";

import UserDetailsModal from "../../components/admin/UserDetailsModal";
const Users = () => {


    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({});

    const [selectedUser, setSelectedUser] = useState(null);

    const [showDetails, setShowDetails] = useState(false);


    useEffect(() => {

        fetchUsers();

    }, [page]);




    const fetchUsers = async () => {


        try {


            const response = await getUsers({

                search,

                page,

                limit: 10

            });



            setUsers(response.users);

            setPagination(response.pagination);



        }
        catch (error) {

            console.log(error);

        }


    };


    const handleRoleChange = async (id, currentRole, newRole) => {

        if (currentRole === newRole) {
            return;
        }

        const confirmChange = window.confirm(
            `Are you sure you want to change this user's role to ${newRole}?`
        );

        if (!confirmChange) {
            return;
        }

        try {

            await updateUserRole(id, newRole);

            // Refresh users after role change
            fetchUsers();

        } catch (error) {

            console.log(error);

        }

    };

    const handleViewUser = async (id) => {

        try {

           const response = await getUserDetails(id);

setSelectedUser({

    ...response.user,

    stats: response.stats

});

setShowDetails(true);

        } catch (error) {

            console.log(error);

        }

    };


    const handleSearch = () => {

        setPage(1);

        fetchUsers();

    };


    const handleDeleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) {
            return;
        }


        try {

            await deleteUser(id);

            // Refresh users list

            fetchUsers();


        } catch (error) {

            console.log(error);


            if (error.response?.data?.message) {

                alert(
                    error.response.data.message
                );

            }

        }

    };


    return (

        <div className="max-w-7xl mx-auto px-6 py-10">


            <div className="
    flex
    justify-between
    items-center
    mb-8
    ">


                <h1 className="text-4xl font-bold">

                    Users Management

                </h1>


            </div>





            {/* Search */}

            <div className="mb-6 flex gap-3">


                <input

                    type="text"

                    placeholder="Search user..."

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    className="
        border
        px-4
        py-2
        rounded-lg
        w-80
        "

                />



                <button

                    onClick={handleSearch}

                    className="
        bg-blue-600
        text-white
        px-5
        rounded-lg
        "

                >

                    Search

                </button>


            </div>






            {/* Users Table */}


            <div className="
    bg-white
    shadow-md
    rounded-xl
    overflow-hidden
    ">


                <table className="w-full">


                    <thead className="bg-gray-100">


                        <tr>


                            <th className="p-4 text-left">
                                ID
                            </th>


                            <th className="p-4 text-left">
                                Name
                            </th>


                            <th className="p-4 text-left">
                                Email
                            </th>


                            <th className="p-4 text-left">
                                Role
                            </th>


                            <th className="p-4 text-left">
                                Points
                            </th>


                            <th className="p-4 text-left">
                                Joined
                            </th>


                            <th className="p-4 text-left">
                                Action
                            </th>


                        </tr>


                    </thead>


                    <tbody>


                        {
                            users.map((user) => (


                                <tr
                                    key={user.id}
                                    className="border-b"
                                >


                                    <td className="p-4">
                                        {user.id}
                                    </td>


                                    <td className="p-4">
                                        {user.name}
                                    </td>


                                    <td className="p-4">
                                        {user.email}
                                    </td>


                                    <td className="p-4">

                                        <select

                                            value={user.role}

                                            onChange={(e) =>
                                                handleRoleChange(
                                                    user.id,
                                                    user.role,
                                                    e.target.value
                                                )
                                            }

                                            className={`
            px-3
            py-2
            rounded-lg
            border
            font-medium
            outline-none
            cursor-pointer

            ${user.role === "admin"
                                                    ? "bg-purple-100 text-purple-700 border-purple-300"
                                                    : "bg-blue-100 text-blue-700 border-blue-300"
                                                }
        `}

                                        >

                                            <option value="user">
                                                User
                                            </option>

                                            <option value="admin">
                                                Admin
                                            </option>

                                        </select>

                                    </td>


                                    <td className="p-4">
                                        ⭐ {user.points}
                                    </td>


                                    <td className="p-4">
                                        {
                                            new Date(
                                                user.created_at
                                            ).toLocaleDateString()
                                        }
                                    </td>


                                    <td className="p-4">

                                        <div className="flex gap-2">

                                            {/* View */}

                                            <button

                                                onClick={() =>
                                                    handleViewUser(user.id)
                                                }

                                                className="
                bg-green-500
                text-white
                px-3
                py-2
                rounded-lg
                flex
                items-center
                gap-2
            "

                                            >

                                                <Eye size={18} />

                                                View

                                            </button>


                                            {/* Delete */}

                                            <button

                                                onClick={() =>
                                                    handleDeleteUser(user.id)
                                                }

                                                className="
                bg-red-500
                text-white
                px-3
                py-2
                rounded-lg
                flex
                items-center
                gap-2
                hover:bg-red-600
            "

                                            >

                                                <Trash2 size={18} />

                                                Delete

                                            </button>

                                        </div>

                                    </td>


                                </tr>


                            ))
                        }


                    </tbody>


                </table>


            </div>





            {/* Pagination */}


            <div className="
flex
justify-center
gap-4
mt-8
">


                <button

                    disabled={page === 1}

                    onClick={() => setPage(page - 1)}

                    className="
bg-gray-200
px-4
py-2
rounded-lg
"

                >

                    Previous

                </button>




                <span className="px-4 py-2">

                    Page {pagination.page}

                </span>





                <button

                    disabled={
                        page === pagination.totalPages
                    }

                    onClick={() => setPage(page + 1)}

                    className="
bg-gray-200
px-4
py-2
rounded-lg
"

                >

                    Next

                </button>


            </div>


            {showDetails && (

                <UserDetailsModal

                    user={selectedUser}

                    onClose={() => {

                        setShowDetails(false);

                        setSelectedUser(null);

                    }}

                />

            )}
        </div>


    );


};


export default Users;