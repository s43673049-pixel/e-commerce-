import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

const VendorNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <h1 className="text-xl font-semibold text-gray-800">Vendor Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-700">{user?.name || "Vendor"}</span>

        <button onClick={handleLogout} className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
>Logout</button>
      </div>
    </header>
  );
};

export default VendorNavbar;
