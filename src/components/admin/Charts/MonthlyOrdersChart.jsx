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

import { getMonthlyOrders } from "../../../api/dashboardApi";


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


const MonthlyOrdersChart = () => {

    const [data, setData] = useState([]);


    useEffect(() => {

        fetchMonthlyOrders();

    }, []);



    const fetchMonthlyOrders = async () => {

        try {

            const response = await getMonthlyOrders();


            console.log("API Response:", response.data);



            const chartData = response.data.monthlyOrders.map((item) => ({

                month: monthNames[Number(item.month)],

                totalOrders: Number(item.totalOrders)

            }));



            console.log("Chart Data:", chartData);



            setData(chartData);



        } catch(error) {

            console.log(error);

        }

    };



    return (

        <div className="bg-white rounded-xl shadow-md p-6 h-[420px] w-full">

    <h2 className="text-xl font-semibold mb-4">
        Monthly Orders
    </h2>


    <div className="w-full h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis allowDecimals={false} />

                <Tooltip
    formatter={(value)=>[
        Number(value) || 0,
        "Orders"
    ]}
/>

                <Line
                    type="monotone"
                    dataKey="totalOrders"
                    stroke="#3b82f6"
                    strokeWidth={3}
                />

            </LineChart>

        </ResponsiveContainer>

    </div>

</div>

    );

};


export default MonthlyOrdersChart;