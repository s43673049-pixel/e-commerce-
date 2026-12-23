import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Package,
  ShoppingCart,
  User,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/vendor/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Shop",
    path: "/vendor/shop",
    icon: Store,
  },
  {
    name: "My Products",
    path: "/vendor/products",
    icon: Package,
  },
  {
    name: "My Orders",
    path: "/vendor/orders",
    icon: ShoppingCart,
  },
  {
    name: "My Profile",
    path: "/vendor/profile",
    icon: User,
  },
];

const VendorSidebar = () => {
  return (
    <aside className="min-h-screen w-64 bg-gray-900 p-5 text-white">
      <h2 className="mb-8 text-2xl font-bold">Vendor Panel</h2>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default VendorSidebar;
