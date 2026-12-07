import { useEffect, useState } from "react";
import { getRecentUsers } from "../../api/dashboardApi";


const RecentUsers = () => {

    const [users, setUsers] = useState([]);


    useEffect(() => {

        fetchRecentUsers();

    }, []);



    const fetchRecentUsers = async () => {

        try {

            const response = await getRecentUsers();

            setUsers(response.data.recentUsers);


        } catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="bg-white rounded-lg shadow-md p-6 mt-8">


            <h2 className="text-xl font-semibold mb-4">
                Recent Users
            </h2>



            <div className="overflow-x-auto">


                <table className="min-w-full">


                    <thead>


                        <tr className="bg-gray-100">


                            <th className="px-4 py-3 text-left">
                                Name
                            </th>


                            <th className="px-4 py-3 text-left">
                                Email
                            </th>


                            <th className="px-4 py-3 text-left">
                                Points
                            </th>


                            <th className="px-4 py-3 text-left">
                                Joined Date
                            </th>


                        </tr>


                    </thead>



                    <tbody>


                        {
                            users.length > 0 ?

                            users.map((user)=>(


                                <tr
                                    key={user.id}
                                    className="border-b hover:bg-gray-50"
                                >


                                    <td className="px-4 py-3">
                                        {user.name}
                                    </td>


                                    <td className="px-4 py-3">
                                        {user.email}
                                    </td>


                                    <td className="px-4 py-3">

                                        {user.points}

                                    </td>


                                    <td className="px-4 py-3">

                                        {new Date(user.created_at)
                                        .toLocaleDateString()}

                                    </td>


                                </tr>


                            ))

                            :

                            (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center py-4"
                                    >
                                        No Users Found
                                    </td>

                                </tr>

                            )

                        }


                    </tbody>


                </table>


            </div>


        </div>

    );

};


export default RecentUsers;