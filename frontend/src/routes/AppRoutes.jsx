import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/login";
import Register from "../pages/auth/Register";
import ProtectedRoute from "../components/ProtectedRoute";

const Home = () => (
     <div className="p-10 text-3xl font-bold">
        Welcome to Multi-Vendor Marketplace
    </div>
);

const Dashboard = ({ role }) => (
 <div className="p-10 text-3xl font-bold">
       { role } Dashboard
    </div>
);

const AppRoutes = () => {
    return (
        <Routes> 
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />} />
             <Route path="/admin/dashboard" element={<Dashboard  role="Admin"/>} />
             
              <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
                <Route path="/vendor/dashboard" element={<Dashboard role="Vendor" />}
                />
            </Route>
        </Routes>
        
    );
};

export default AppRoutes;