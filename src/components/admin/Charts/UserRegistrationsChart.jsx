import { useEffect, useState } from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { getMonthlyUsers } from "../../../api/dashboardApi";

const monthNames = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

const UserRegistrationsChart = () => {

    const [data, setData] = useState([]);
     console.log("UserRegistrationsChart Rendered");


    useEffect(() => {

        fetchMonthlyUsers();

    }, []);

    const fetchMonthlyUsers = async () => {

        try {

            const response = await getMonthlyUsers();

            const chartData = response.data.monthlyUsers.map((item) => ({
                month: monthNames[Number(item.month)],
                totalUsers: Number(item.totalUsers)
            }));

            setData(chartData);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="bg-white rounded-xl shadow-md p-6 h-[420px]">

            <h2 className="text-xl font-semibold mb-4">
                Monthly User Registrations
            </h2>

            <div className="w-full h-[320px]">

                <ResponsiveContainer width="100%" height="100%">

                    <LineChart
                        data={data}
                        margin={{
                            top: 20,
                            right: 20,
                            left: 10,
                            bottom: 20
                        }}
                    >

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis allowDecimals={false} />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="totalUsers"
                            stroke="#22c55e"
                            strokeWidth={3}
                            dot={{ r: 5 }}
                            activeDot={{ r: 7 }}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

        </div>

    );

};

export default UserRegistrationsChart;