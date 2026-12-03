import { useAuth } from "../../context/AuthContext";
import LogoutButton from "../LogoutButton";

const AdminNavbar = () => {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <h1 className="text-xl font-semibold">Admin Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Welcome, {user?.name}</span>

        <LogoutButton />
      </div>
    </header>
  );
};

export default AdminNavbar;
