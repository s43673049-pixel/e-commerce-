import { useEffect, useState } from "react";
import { getMyShop, updateMyShop } from "../../services/vendorService";

const MyShop = () => {
    const [formData, setFormData] = useState({ shop_name: "", shop_description: "", shop_logo: "", address: ""});

 const [approvalStatus, setApprovalStatus] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchShop = async () => {
            try {
                const response = await getMyShop();

                setFormData({
                    shop_name: response.shop.shop_name || "",
                     shop_description: response.shop.shop_description || "",
                      shop_logo: response.shop.shop_logo || "",
                       address: response.shop.address || "",
                });

                setApprovalStatus(response.shop.approval_satatus || "");
            } catch(err) {
                setError( err.response?.data?.message || "Unable to load details.");
            } finally {
                setLoading(false);
            }
        };

        fetchShop();
    }, []);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
};

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage("");
        setError("");
        
        try{
            const response = await updateMyShop(formData);
              setFormData({
                shop_name: response.shop.shop_name || "",
                shop_description: response.shop.shop_description || "",
                shop_logo: response.shop.shop_logo || "",
                address: response.shop.address || ""
            });

            setMessage(response.message || "Shop updated successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to update shop details."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="text-gray-600">Loading shop details...</p>;
    }

    if (error && !formData.shop_name) {
        return (
            <div className="rounded-lg bg-red-100 p-4 text-red-700">
                {error}
            </div>
        );
    }

return (
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                My Shop
            </h2>

            <p className="mb-6 text-sm text-gray-500">
                Manage your shop information.
            </p>

            {approvalStatus && (
                <div className="mb-5 rounded-lg bg-blue-50 p-3 text-sm">
                    Approval Status:{" "}
                    <span className="font-semibold capitalize">
                        {approvalStatus}
                    </span>
                </div>
            )}

            {message && (
                <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
                    {message}
                </div>
            )}

            {error && (
                <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block font-medium">
                        Shop Name
                    </label>
                    <input
                        type="text"
                        name="shop_name"
                        value={formData.shop_name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Shop Description
                    </label>
                    <textarea
                        name="shop_description"
                        value={formData.shop_description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Shop Logo URL
                    </label>
                    <input
                        type="text"
                        name="shop_logo"
                        value={formData.shop_logo}
                        onChange={handleChange}
                        placeholder="Enter logo image URL"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Shop Address
                    </label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows="3"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {saving ? "Saving..." : "Save Shop Details"}
                </button>
            </form>
        </div>
    );
};

export default MyShop;
