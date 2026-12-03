import { useEffect, useState } from "react";
import { Users,  Store, Package, ShoppingCart, } from "lucide-react";

import StatCard from "../../components/admin/StateCard";
import { getDashboardStats } from "../../services/adminService";

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalVendors: 0,
        totalProducts: 0,
        totalOrders: 0
    });

    const [loading , setLoading] = useState(true);
    const [error, setError] = useState("");

     useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data.stats);
            } catch (err) {
                console.error(err);
                setError(
                    err.response?.data?.message || "Failed to load dashboard statistics"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }



  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">
        Dashboard 
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Users" value={stats.totalUsers} icon={Users} />
        <StatCard title="Total Vendors" value={stats.totalVendors} icon={Store} />
        <StatCard title="Total Products" value={stats.totalProducts} icon={Package} />
        <StatCard title="Total Orders" value={stats.totalOrders} icon={ShoppingCart} />
      </div>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">
          Welcome to your Admin Panel
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your marketplace from one place.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;