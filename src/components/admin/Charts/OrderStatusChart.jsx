import { useEffect, useState } from "react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import { getOrderStatus } from "../../../api/dashboardApi";


const COLORS = [
    "#22c55e", // Delivered
    "#facc15", // Pending
    "#3b82f6", // Processing
    "#ef4444"  // Cancelled
];


const OrderStatusChart = () => {

    const [data, setData] = useState([]);


    useEffect(() => {
        fetchOrderStatus();
    }, []);



    const fetchOrderStatus = async () => {

        try {

            const response = await getOrderStatus();

            console.log(response.data);


            const chartData = response.data.orderStatus.map(
                (item, index) => ({
                    ...item,
                    fill: COLORS[index % COLORS.length]
                })
            );


            setData(chartData);


        } catch(error) {

            console.log(error);

        }

    };



    return (

        <div className="bg-white rounded-xl shadow-md p-6 w-full">


            <h2 className="text-xl font-semibold mb-4">
                Order Status
            </h2>



            <div style={{ width:"100%", height:"330px" }}>


                <ResponsiveContainer width="100%" height="100%">


                    <PieChart>


                        <Pie
                            data={data}
                            dataKey="totalOrders"
                            nameKey="status"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            labelLine={true}

                            label={({
                                cx,
                                cy,
                                midAngle,
                                outerRadius,
                                status,
                                totalOrders
                            }) => {

                                const RADIAN = Math.PI / 180;

                                const radius = outerRadius + 35;

                                const x =
                                    cx +
                                    radius *
                                    Math.cos(-midAngle * RADIAN);


                                const y =
                                    cy +
                                    radius *
                                    Math.sin(-midAngle * RADIAN);



                                return (

                                    <text
                                        x={x}
                                        y={y}
                                        fill="#333"
                                        textAnchor={
                                            x > cx
                                                ? "start"
                                                : "end"
                                        }
                                        dominantBaseline="central"
                                        fontSize={12}
                                    >

                                        {`${status} (${totalOrders})`}

                                    </text>

                                );

                            }}

                        >


                            {
                                data.map((entry,index)=>(

                                    <Cell
                                        key={index}
                                        fill={entry.fill}
                                    />

                                ))
                            }


                        </Pie>



                        <Tooltip
    formatter={(value)=>[
        Number(value) || 0,
        "Orders"
    ]}
/>



                        <Legend
                            verticalAlign="bottom"
                            height={30}
                        />


                    </PieChart>


                </ResponsiveContainer>


            </div>


        </div>

    );

};


export default OrderStatusChart;