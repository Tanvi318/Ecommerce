import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaGift, FaStar } from "react-icons/fa";
import api from "../../services/api";

const ProductDetails = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetchProduct();
    }, []);

    const fetchProduct = async () => {

        try {

            const response = await api.get(`/products/${id}`);

            setProduct(response.data.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!product) {

        return (
            <div className="text-center py-20 text-xl">
                Loading...
            </div>
        );

    }

    return (

        <div className="max-w-7xl mx-auto px-6 py-14">

            <div className="grid md:grid-cols-2 gap-14">

                {/* Image */}

                <div className="bg-gray-100 rounded-3xl flex justify-center items-center p-10">

                    <img
                        src={`http://localhost:5000/uploads/${product.image}`}
                        alt={product.product_name}
                        className="w-96 object-contain"
                    />

                </div>

                {/* Details */}

                <div>

                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">

                        {product.category_name}

                    </span>

                    <h1 className="text-4xl font-bold mt-5">

                        {product.product_name}

                    </h1>

                    <div className="flex items-center gap-1 mt-4 text-yellow-400">

                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />

                        <span className="text-gray-500 ml-2">

                            (4.8)

                        </span>

                    </div>

                    <p className="mt-6 text-gray-600 leading-8">

                        {product.description}

                    </p>

                    <div className="mt-8">

                        <span className="bg-green-100 text-green-700 px-5 py-3 rounded-full flex items-center gap-2 w-fit">

                            <FaGift />

                            {product.points_required} Reward Points

                        </span>

                    </div>

                    <div className="mt-6">

                        {product.stock > 0 ? (

                            <span className="text-green-600 font-semibold">

                                In Stock ({product.stock})

                            </span>

                        ) : (

                            <span className="text-red-600 font-semibold">

                                Out Of Stock

                            </span>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ProductDetails;