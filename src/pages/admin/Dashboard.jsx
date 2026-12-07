import { useEffect, useState } from "react";
import DashboardCard from "../../components/admin/DashboardCard";
import { getDashboard } from "../../api/dashboardApi";
import RecentOrders from "../../components/admin/RecentOrders";
import LowStockProducts from "../../components/admin/LowStockProducts";
import RecentUsers from "../../components/admin/RecentUsers";
import OrderStatusChart from "../../components/admin/charts/OrderStatusChart";
import MonthlyOrdersChart from "../../components/admin/charts/MonthlyOrdersChart";
import UserRegistrationsChart from "../../components/admin/charts/UserRegistrationsChart";
import TopRedeemedProductsChart from "../../components/admin/charts/TopRedeemedProductsChart";

const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState(null);


  useEffect(() => {

    fetchDashboard();

  }, []);



  const fetchDashboard = async () => {

    try {

      const response = await getDashboard();

      setDashboardData(response.data.data);

    } catch (error) {

      console.log(error);

    }

  };


  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>



      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">


        <DashboardCard
          title="Users"
          value={dashboardData?.totalUsers || 0}
        />


        <DashboardCard
          title="Products"
          value={dashboardData?.totalProducts || 0}
        />


        <DashboardCard
          title="Categories"
          value={dashboardData?.totalCategories || 0}
        />


        <DashboardCard
          title="Orders"
          value={dashboardData?.totalOrders || 0}
        />


        <DashboardCard
          title="Points Redeemed"
          value={dashboardData?.totalPointsRedeemed || 0}
        />


      </div>



      {/* Recent Orders */}

      <RecentOrders />



      {/* Low Stock Products */}

      <LowStockProducts />

      {/* Recent Users */}

      <RecentUsers />

      {/* Order Status Chart */}
      
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

    <OrderStatusChart />

    <MonthlyOrdersChart />

     <UserRegistrationsChart />

 <TopRedeemedProductsChart />
</div>
    </div>

  );

};


export default Dashboard;