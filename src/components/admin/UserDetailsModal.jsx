import { X } from "lucide-react";

const UserDetailsModal = ({ user, onClose }) => {

    if (!user) return null;

    return (
        <div className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-50
            px-4
        ">

            <div className="
                bg-white
                w-full
                max-w-md
                rounded-2xl
                shadow-xl
                p-6
            ">

                {/* Header */}

                <div className="
                    flex
                    justify-between
                    items-center
                    mb-6
                ">

                    <h2 className="text-2xl font-bold">
                        User Details
                    </h2>

                    <button
                        onClick={onClose}
                        className="
                            text-gray-500
                            hover:text-gray-800
                        "
                    >
                        <X size={24} />
                    </button>

                </div>


                {/* User Details */}

                <div className="space-y-4">

                    <div>
                        <p className="text-sm text-gray-500">
                            Name
                        </p>

                        <p className="font-semibold text-lg">
                            {user.name}
                        </p>
                    </div>


                    <div>
                        <p className="text-sm text-gray-500">
                            Email
                        </p>

                        <p className="font-semibold">
                            {user.email}
                        </p>
                    </div>


                    <div>
                        <p className="text-sm text-gray-500">
                            Role
                        </p>

                        <span className="
                            inline-block
                            bg-blue-100
                            text-blue-700
                            px-3
                            py-1
                            rounded-full
                            text-sm
                            font-medium
                        ">
                            {user.role}
                        </span>
                    </div>


                    <div>
                        <p className="text-sm text-gray-500">
                            Reward Points
                        </p>

                        <p className="font-semibold text-lg">
                            ⭐ {user.points}
                        </p>
                    </div>


                    <div>
                        <p className="text-sm text-gray-500">
                            Joined Date
                        </p>

                        <p className="font-semibold">
                            {new Date(
                                user.created_at
                            ).toLocaleDateString()}
                        </p>
                    </div>


<div>
    <p className="text-sm text-gray-500">
        Total Orders
    </p>

    <p className="font-semibold text-lg">
        📦 {user.stats?.totalOrders ?? 0}
    </p>
</div>


<div>
    <p className="text-sm text-gray-500">
        Total Points Redeemed
    </p>

    <p className="font-semibold text-lg">
        ⭐ {user.stats?.totalPointsRedeemed ?? 0}
    </p>
</div>
                </div>


                {/* Close Button */}

                <div className="mt-8">

                    <button
                        onClick={onClose}
                        className="
                            w-full
                            bg-gray-800
                            text-white
                            py-2.5
                            rounded-lg
                            hover:bg-gray-900
                        "
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
};

export default UserDetailsModal;