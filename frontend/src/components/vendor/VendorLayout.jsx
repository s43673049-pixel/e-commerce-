import { Outlet } from "react-router-dom";
import VendorNavbar from "./VendorNavbar";
import VendorSidebar from "./VendorSidebar";

const VendorLayout = () => {
    return (
         <div className="flex min-h-screen bg-gray-100">
      <VendorSidebar />

      <div className="flex-1">
        <VendorNavbar />

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default VendorLayout;