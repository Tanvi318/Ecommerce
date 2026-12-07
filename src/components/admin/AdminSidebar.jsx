import React from "react";
import { Link } from "react-router-dom";


const AdminSidebar = () => {


return (

<div className="w-64 bg-gray-900 text-white min-h-screen p-5">


<h2 className="text-2xl font-bold mb-8">
Admin Panel
</h2>


<nav className="space-y-4">


<Link 
to="/admin/dashboard"
className="block hover:text-blue-400"
>
Dashboard
</Link>


<Link 
to="/admin/products"
className="block hover:text-blue-400"
>
Products
</Link>


<Link 
to="/admin/orders"
className="block hover:text-blue-400"
>
Orders
</Link>


<Link 
to="/admin/users"
className="block hover:text-blue-400"
>
Users
</Link>


<Link 
to="/admin/categories"
className="block hover:text-blue-400"
>
Categories
</Link>


</nav>


</div>

);

};


export default AdminSidebar;