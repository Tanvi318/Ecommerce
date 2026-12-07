import {
    Users,
    Package,
    ShoppingCart,
    Layers,
    Coins
} from "lucide-react";


const DashboardCard = ({ title, value }) => {


    const icons = {

        Users: Users,

        Products: Package,

        Categories: Layers,

        Orders: ShoppingCart,

        "Points Redeemed": Coins

    };


    const colors = {

        Users: "bg-blue-100 text-blue-600",

        Products: "bg-purple-100 text-purple-600",

        Categories: "bg-green-100 text-green-600",

        Orders: "bg-orange-100 text-orange-600",

        "Points Redeemed":
            "bg-yellow-100 text-yellow-600"

    };


    const Icon = icons[title];



    return (

        <div
            className="
            bg-white 
            rounded-xl 
            shadow-md 
            p-6
            flex
            items-center
            justify-between
            hover:shadow-lg
            transition
            duration-300
            "
        >


            <div>

                <h3 className="text-gray-500 text-sm font-medium">

                    {title}

                </h3>


                <p className="text-3xl font-bold mt-2">

                    {value}

                </p>


            </div>



            <div
                className={`
                    w-14
                    h-14
                    rounded-full
                    flex
                    items-center
                    justify-center
                    ${colors[title]}
                `}
            >

                {
                    Icon && (
                        <Icon
                            size={28}
                        />
                    )
                }


            </div>


        </div>

    );

};


export default DashboardCard;