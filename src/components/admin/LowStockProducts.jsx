import { useEffect, useState } from "react";
import { getLowStockProducts } from "../../api/dashboardApi";


const LowStockProducts = () => {

    const [products, setProducts] = useState([]);


    useEffect(() => {

        fetchLowStockProducts();

    }, []);



    const fetchLowStockProducts = async () => {

        try {

            const response = await getLowStockProducts();

            setProducts(response.data.lowStockProducts);


        } catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="bg-white rounded-lg shadow-md p-6 mt-8">


            <h2 className="text-xl font-semibold mb-4">
                Low Stock Products
            </h2>



            <div className="overflow-x-auto">


                <table className="min-w-full">


                    <thead>


                        <tr className="bg-gray-100">


                            <th className="px-4 py-3 text-left">
                                Product
                            </th>


                            <th className="px-4 py-3 text-left">
                                Stock
                            </th>


                            <th className="px-4 py-3 text-left">
                                Points Required
                            </th>


                            <th className="px-4 py-3 text-left">
                                Status
                            </th>


                        </tr>


                    </thead>



                    <tbody>


                        {
                            products.length > 0 ?

                            products.map((product)=>(


                                <tr
                                    key={product.id}
                                    className="border-b hover:bg-gray-50"
                                >


                                    <td className="px-4 py-3">
                                        {product.product_name}
                                    </td>



                                    <td className="px-4 py-3">

                                        {product.stock}

                                    </td>



                                    <td className="px-4 py-3">

                                        {product.points_required}

                                    </td>



                                    <td className="px-4 py-3">


                                        <span
                                            className="
                                            px-3
                                            py-1
                                            rounded-full
                                            text-sm
                                            bg-red-100
                                            text-red-700
                                            "
                                        >

                                            Low Stock

                                        </span>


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

                                        No Low Stock Products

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


export default LowStockProducts;