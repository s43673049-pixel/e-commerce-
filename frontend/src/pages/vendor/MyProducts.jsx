import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getMyProducts, deleteProducts } from "../../services/vendorProductService";

const MyProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await getMyProducts();
            setProducts(response.products || []);
            setError("");
        } catch(err) {
            setError(err.response?.data?.message || "Unable to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() =>  { fetchProducts }, []);

    const handleDelete = async (id) => {
        
        const confirmed = window.confirm("Are you sure you want to delete this product?");

        if(!confirmed) return;

        try{
            await deleteProducts(id);
            setProducts((prev) => prev.filter((product) => product.id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Unable to Delete product");
        }
    };

      const statusStyle = {
        pending: "bg-yellow-100 text-yellow-700",
        approved: "bg-green-100 text-green-700",
        rejected: "bg-red-100 text-red-700"
    };

    if (loading) {
        return <p className="p-6">Loading products...</p>;
    }
     return (
        <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        My Products
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Manage your shop products.
                    </p>
                </div>

                <Link
                    to="/vendor/products/add"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Product
                </Link>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </div>
            )}

            {products.length === 0 ? (
                <div className="rounded-xl bg-white p-10 text-center shadow">
                    <h2 className="text-lg font-semibold text-gray-700">
                        No products found
                    </h2>
                    <p className="mt-2 text-gray-500">
                        Start by adding your first product.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl bg-white shadow">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-sm text-gray-600">
                            <tr>
                                <th className="p-4">Product</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Stock</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-t border-gray-100"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-12 w-12 rounded-lg object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                                                    No image
                                                </div>
                                            )}

                                            <span className="font-medium">
                                                {product.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        {product.category_name || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        ₹{Number(product.price).toFixed(2)}
                                    </td>

                                    <td className="p-4">
                                        {product.stock}
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                                statusStyle[product.status] ||
                                                "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            {product.status}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <Link
                                                to={`/vendor/products/edit/${product.id}`}
                                                className="text-blue-600 hover:text-blue-800"
                                                title="Edit product"
                                            >
                                                <Pencil size={18} />
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(product.id)
                                                }
                                                className="text-red-600 hover:text-red-800"
                                                title="Delete product"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyProducts;

