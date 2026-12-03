import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/login";
import Register from "../pages/auth/Register";
import ProtectedRoute from "./ProtectedRoute";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLayout from "../components/admin/AdminLayout";
import Manage Users from "../pages/admin/ManageUsers"

const Home = () => (
  <div className="p-10 text-3xl font-bold">
    Welcome to Multi-Vendor Marketplace
  </div>
);

const Dashboard = ({ role }) => (
  <div className="p-10 text-3xl font-bold">{role} Dashboard</div>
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
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
        <Route path="/vendor/dashboard" element={<Dashboard role="Vendor" />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
       </Route>
    </Routes>
  );
};

export default AppRoutes;
