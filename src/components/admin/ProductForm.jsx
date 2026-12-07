import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";


const ProductForm = ({
    formData,
    setFormData,
    imagePreview,
    setImagePreview,
    onSubmit,
    onCancel,
    buttonText
}) => {


    const [categories, setCategories] = useState([]);



    useEffect(() => {

        fetchCategories();

    }, []);




    const fetchCategories = async () => {

        try {

            const response = await getCategories();

            setCategories(response.data);


        } catch(error) {

            console.log(error);

        }

    };





    const handleChange = (e) => {

        const { name, value } = e.target;


        setFormData({

            ...formData,

            [name]: value

        });

    };






    const handleImage = (e) => {


        const file = e.target.files[0];


        if(!file) return;



        setFormData({

            ...formData,

            image:file

        });



        setImagePreview(
            URL.createObjectURL(file)
        );


    };





    return (


        <div
            className="
            fixed
            inset-0
            bg-black/50
            flex
            justify-center
            items-center
            z-50
            "
        >



            <div
                className="
                bg-white
                rounded-2xl
                p-6
                w-full
                max-w-2xl
                "
            >



                <h2 className="text-2xl font-bold mb-6">


                    {
                        buttonText === "Add Product"
                        ?
                        "Add Product"
                        :
                        "Edit Product"
                    }


                </h2>







                <div className="grid grid-cols-2 gap-4">



                    {/* Product Name */}

                    <input

                        type="text"

                        name="product_name"

                        placeholder="Product Name"

                        value={formData.product_name}

                        onChange={handleChange}

                        className="
                        border
                        p-3
                        rounded-lg
                        "

                    />






                    {/* Category */}

                    <select

                        name="category_id"

                        value={formData.category_id}

                        onChange={handleChange}

                        className="
                        border
                        p-3
                        rounded-lg
                        "

                    >


                        <option value="">

                            Select Category

                        </option>



                        {
                            categories.map((category)=>(


                                <option

                                    key={category.id}

                                    value={category.id}

                                >

                                    {category.category_name}


                                </option>


                            ))
                        }



                    </select>







                    {/* Points */}


                    <input

                        type="number"

                        name="points_required"

                        placeholder="Points"

                        value={formData.points_required}

                        onChange={handleChange}

                        className="
                        border
                        p-3
                        rounded-lg
                        "

                    />







                    {/* Stock */}


                    <input

                        type="number"

                        name="stock"

                        placeholder="Stock"

                        value={formData.stock}

                        onChange={handleChange}

                        className="
                        border
                        p-3
                        rounded-lg
                        "

                    />



                </div>








                {/* Description */}


                <textarea

                    name="description"

                    placeholder="Description"

                    value={formData.description}

                    onChange={handleChange}

                    className="
                    border
                    p-3
                    rounded-lg
                    w-full
                    mt-4
                    "

                    rows="4"

                />








                {/* Custom Image Upload */}


                <div className="mt-4">


                    <label

                        htmlFor="imageUpload"

                        className="
                        cursor-pointer
                        border-2
                        border-dashed
                        border-gray-300
                        rounded-lg
                        p-6
                        flex
                        flex-col
                        items-center
                        justify-center
                        hover:bg-gray-50
                        transition
                        "

                    >


                        <span
                            className="
                            text-blue-600
                            font-semibold
                            "
                        >

                            Choose File

                        </span>



                        <span
                            className="
                            text-gray-500
                            text-sm
                            mt-2
                            "
                        >


                            {
                                formData.image
                                ?
                                formData.image.name
                                :
                                "No file chosen"
                            }


                        </span>



                    </label>





                    <input

                        id="imageUpload"

                        type="file"

                        accept="image/*"

                        onChange={handleImage}

                        className="hidden"

                    />


                </div>









                {/* Image Preview */}



                {
                    imagePreview && (


                        <img

                            src={imagePreview}

                            alt="preview"

                            className="
                            w-40
                            h-40
                            object-contain
                            mt-4
                            "

                        />


                    )
                }









                {/* Buttons */}


                <div className="flex gap-4 mt-6">



                    <button

                        onClick={onCancel}

                        className="
                        flex-1
                        bg-gray-400
                        text-white
                        py-3
                        rounded-lg
                        "

                    >

                        Cancel


                    </button>







                    <button

                        onClick={onSubmit}

                        className="
                        flex-1
                        bg-blue-600
                        text-white
                        py-3
                        rounded-lg
                        "

                    >

                        {buttonText}


                    </button>




                </div>





            </div>




        </div>


    );

};


export default ProductForm;