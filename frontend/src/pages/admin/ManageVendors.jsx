import { useEffect, useState } from "react";

import {
  getAllVendors,
  updateVendorApproval,
} from "../../services/adminService";

const ManageVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVendors = async () => {
    try {
      const data = await getAllVendors();
      setVendors(data.vendors);
    } catch (error) {
      console.error("Vendor Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (id, approval_status) => {
    try {
      await updateVendorApproval(id, approval_status);

      setVendors((previous) =>
        previous.map((vendor) =>
          vendor.vendor_id === id ? { ...vendor, approval_status } : vendor,
        ),
      );

      alert("Vendor status updated successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update vendor");
    }
  };

  useEffect(() => {
    void fetchVendors();
  }, []);

  if (loading) {
    return <p>Loading vendors...</p>;
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Manage Vendors</h1>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Shop Name</th>
              <th className="p-4">Owner</th>
              <th className="p-4">Email</th>
              <th className="p-4">Approval</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {vendors.map((vendor) => (
              <tr key={vendor.vendor_id} className="border-t">
                <td className="p-4 font-medium">{vendor.shop_name}</td>

                <td className="p-4">{vendor.name}</td>

                <td className="p-4">{vendor.email}</td>

                <td className="p-4 capitalize">{vendor.approval_status}</td>

                <td className="flex gap-2 p-4">
                  <button
                    onClick={() => handleApproval(vendor.vendor_id, "approved")}
                    className="rounded bg-green-600 px-3 py-2 text-white"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleApproval(vendor.vendor_id, "rejected")}
                    className="rounded bg-red-600 px-3 py-2 text-white"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}

            {vendors.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No vendors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageVendors;
