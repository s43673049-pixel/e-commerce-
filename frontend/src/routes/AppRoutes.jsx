import { Link, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ProtectedRoute from "./ProtectedRoute";


import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLayout from "../components/admin/AdminLayout";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageVendors from "../pages/admin/ManageVendors";

const Home = () => (
  <div className="p-10 text-3xl font-bold">
    Welcome to Multi-Vendor Marketplace
  </div>
);

const Dashboard = ({ role }) => (
  <div className="p-10 text-3xl font-bold">{role} Dashboard</div>
);

const NotFound = () => (
  <main className="p-10 text-center">
    <h1 className="text-3xl font-bold">Page not found</h1>
    <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">
      Return home
    </Link>
  </main>
);

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="vendors" element={<ManageVendors />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
        <Route path="/vendor/dashboard" element={<Dashboard role="Vendor" />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
