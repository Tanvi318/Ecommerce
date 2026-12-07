import { useEffect, useState } from "react";

import {
    Pencil,
    Trash2,
    Plus
} from "lucide-react";

import {
    getProducts,
    deleteProduct,
    addProduct,
    updateProduct,
} from "../../services/productService";

import ProductForm from "../../components/admin/ProductForm";


const Products = () => {


    const [products, setProducts] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [editingProduct, setEditingProduct] = useState(null);

    const [imagePreview, setImagePreview] = useState("");


    const [formData, setFormData] = useState({

        category_id: "",
        product_name: "",
        description: "",
        points_required: "",
        stock: "",
        image: null

    });



    useEffect(() => {

        fetchProducts();

    }, []);




    const fetchProducts = async () => {

        try {

            const response = await getProducts();

            setProducts(response.data);


        } catch(error){

            console.log(error);

        }

    };




    const handleAddProduct = async () => {


        try {


            const data = new FormData();


            data.append(
                "category_id",
                formData.category_id
            );


            data.append(
                "product_name",
                formData.product_name
            );


            data.append(
                "description",
                formData.description
            );


            data.append(
                "points_required",
                formData.points_required
            );


            data.append(
                "stock",
                formData.stock
            );



            if(formData.image){

                data.append(
                    "image",
                    formData.image
                );

            }



            await addProduct(data);



            setShowModal(false);



            setFormData({

                category_id:"",
                product_name:"",
                description:"",
                points_required:"",
                stock:"",
                image:null

            });


            setImagePreview("");



            fetchProducts();



        }
        catch(error){

            console.log(error);

        }


    };





    const handleDelete = async (id) => {


        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this product?"
            );


        if(!confirmDelete) return;



        try {


            await deleteProduct(id);



            setProducts(
                products.filter(
                    product => product.id !== id
                )
            );



        }
        catch(error){

            console.log(error);

        }


    };


const handleEditProduct = (product) => {


    setEditingProduct(product);


    setFormData({

        category_id: product.category_id,
        product_name: product.product_name,
        description: product.description,
        points_required: product.points_required,
        stock: product.stock,
        image: null

    });



    if(product.image){

        setImagePreview(
            `http://localhost:5000/uploads/${product.image}`
        );

    }
    else{

        setImagePreview("");

    }



    setShowModal(true);


};


const handleUpdateProduct = async () => {


    try {


        const data = new FormData();



        data.append(
            "category_id",
            formData.category_id
        );


        data.append(
            "product_name",
            formData.product_name
        );


        data.append(
            "description",
            formData.description
        );


        data.append(
            "points_required",
            formData.points_required
        );


        data.append(
            "stock",
            formData.stock
        );



        if(formData.image){

            data.append(
                "image",
                formData.image
            );

        }




        await updateProduct(
            editingProduct.id,
            data
        );



        setShowModal(false);


        setEditingProduct(null);


        fetchProducts();



    }
    catch(error){

        console.log(error);

    }


};

    return (


        <div className="max-w-7xl mx-auto px-6 py-10">



            <div className="flex justify-between items-center mb-10">


                <h1 className="text-4xl font-bold">

                    All Products

                </h1>




                <button

                    onClick={() => {


                        setEditingProduct(null);



                        setFormData({

                            category_id:"",
                            product_name:"",
                            description:"",
                            points_required:"",
                            stock:"",
                            image:null

                        });



                        setImagePreview("");

                        setShowModal(true);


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

                    <Plus size={20}/>

                    Add Product


                </button>


            </div>






            <div
                className="
                grid
                grid-cols-1
                md:grid-cols-2
                lg:grid-cols-4
                gap-8
                "
            >



                {
                    products.length > 0 ?


                    products.map((product)=>(



                        <div

                            key={product.id}

                            className="
                            bg-white
                            rounded-xl
                            shadow-md
                            overflow-hidden
                            "

                        >



                            <div
                                className="
                                h-56
                                bg-gray-100
                                flex
                                justify-center
                                items-center
                                "
                            >

                                <img

                                    src={
                                        `http://localhost:5000/uploads/${product.image}`
                                    }

                                    alt={product.product_name}

                                    className="
                                    h-full
                                    w-full
                                    object-contain
                                    "

                                />

                            </div>





                            <div className="p-5">


                                <h2 className="text-xl font-semibold">

                                    {product.product_name}

                                </h2>



                                <p className="text-gray-500">

                                    {product.category_name}

                                </p>




                                <div className="flex gap-2 mt-4">


                                    <span className="
                                    bg-blue-100
                                    text-blue-700
                                    px-3
                                    py-1
                                    rounded-full
                                    ">

                                        ⭐ {product.points_required}

                                    </span>



                                    <span className="
                                    bg-green-100
                                    text-green-700
                                    px-3
                                    py-1
                                    rounded-full
                                    ">

                                        Stock {product.stock}

                                    </span>


                                </div>




                                <div className="flex gap-3 mt-5">


                                   <button

    onClick={() => handleEditProduct(product)}

    className="
    flex-1
    bg-yellow-500
    text-white
    py-2
    rounded-lg
    flex
    items-center
    justify-center
    gap-2
    "

>

    <Pencil size={18} />

    Edit

</button>



                                    <button

                                        onClick={() =>
                                            handleDelete(product.id)
                                        }


                                        className="
                                        flex-1
                                        bg-red-500
                                        text-white
                                        py-2
                                        rounded-lg
                                        flex
                                        justify-center
                                        items-center
                                        gap-2
                                        "

                                    >

                                        <Trash2 size={18}/>

                                        Delete


                                    </button>


                                </div>


                            </div>


                        </div>



                    ))

                    :

                    <p>
                        No Products Found
                    </p>


                }



            </div>

{
    showModal && (

        <ProductForm

            formData={formData}

            setFormData={setFormData}

            imagePreview={imagePreview}

            setImagePreview={setImagePreview}

            onSubmit={
                editingProduct
                    ? handleUpdateProduct
                    : handleAddProduct
            }

            onCancel={() => {

                setShowModal(false);

                setEditingProduct(null);

                setFormData({
                    category_id: "",
                    product_name: "",
                    description: "",
                    points_required: "",
                    stock: "",
                    image: null
                });

                setImagePreview("");

            }}

            buttonText={
                editingProduct
                    ? "Update Product"
                    : "Add Product"
            }

        />

    )
}


        </div>


    );

};


export default Products;