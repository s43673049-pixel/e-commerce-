import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const ProtectedRoute = ({ allowedRole = [] }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if(allowedRole.length > 0 && !allowedRole.includes(user.role)) {
        return <Navigate to="/" replace />
    }

    return <Outlet />;
};

export default ProtectedRoute;