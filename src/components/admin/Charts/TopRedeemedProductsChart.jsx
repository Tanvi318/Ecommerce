import { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { getTopRedeemedProducts } from "../../../api/dashboardApi";


const TopRedeemedProductsChart = () => {

    const [data, setData] = useState([]);



    useEffect(() => {

        fetchTopProducts();

    }, []);



    const fetchTopProducts = async () => {

        try {

            const response = await getTopRedeemedProducts();

            console.log(
                "Top Products:",
                response.data
            );


            const chartData =
                response.data.topRedeemedProducts.map((item) => ({

                    name: item.product_name || "Unknown",

                    totalRedeemed:
                        Number(item.totalQuantity) || 0

                }));


            console.log(
                "Chart Data:",
                chartData
            );


            setData(chartData);


        } catch(error) {

            console.log(error);

        }

    };



    return (

        <div className="bg-white rounded-xl shadow-md p-6 h-[420px] w-full">


            <h2 className="text-xl font-semibold mb-4">

                Top Redeemed Products

            </h2>



            <div style={{ width:"100%", height:"320px" }}>


                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >


                    <BarChart

                        data={data}

                        margin={{
                            top:20,
                            right:20,
                            left:10,
                            bottom:60
                        }}

                    >


                        <CartesianGrid
                            strokeDasharray="3 3"
                        />



                        <XAxis

                            dataKey="name"

                            angle={-35}

                            textAnchor="end"

                            interval={0}

                            height={60}

                        />



                        <YAxis

                            allowDecimals={false}

                        />



                        <Tooltip

                            formatter={(value)=>[
                                Number(value) || 0,
                                "Redeemed"
                            ]}

                        />



                        <Bar

                            dataKey="totalRedeemed"

                            fill="#8b5cf6"

                            barSize={40}

                        />


                    </BarChart>


                </ResponsiveContainer>


            </div>


        </div>

    );

};


export default TopRedeemedProductsChart;