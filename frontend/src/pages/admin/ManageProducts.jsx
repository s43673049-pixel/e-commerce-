import { useEffect, useState } from "react";
import { getAllProducts, updateProductStatus } from "../../services/adminService";

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getAllProducts();  console.log("PRODUCTS RESPONSE:", data.data);
                setProducts(data.products);


            }catch (error) {
                    console.error("PRODUCT FETCH ERROR:", error.response?.data || error);

                setError( error.response?.data?.message || "Unable to load products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        try {
            await updateProductStatus(id, newStatus);
            setProducts((prev) => prev.map(products.id === id ? {...products, status: newStatus} : products));
        } catch (error) {
            alert(error.response?.data?.message || "Unable to update products");
        }
    };

    const filteredProducts = products.filter((products) => { 
        const matchSearch = products.name.toLowerCase().includes(search.toLowerCase());
        
        const matchStaus = status === "all"  || products.status === status;

        return matchSearch && matchStaus;
    });

    if(loading) return <p>Loading products...</p>;
    if(error) {
         return <p className="text-red-600">{error}</p>
        }

        return (
            <div>
                <h1 className="mb-6 text-2xl font-bold">Mangae Products</h1>
                <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                    <input type="text"
                    placeholder="Search products..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="rounded-lg border bg-white p-3"/>

                    <select value={status}
                    onChange={(e)=> setStatus(e.target.value)}
                    className="rounded-lg border bg-white p-3"
                    >
                        <option value="all"> ALL Status</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                <div className="overflow-x-auto rounded-xl bg-white shadow">
                     <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">products</th>
                            <th className="p-4">Vendor</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((products) => (
                                <tr key={products.id} className="border-t">
                                    <td className="p-4 font-medium">
                                        {products.name}
                                    </td>

                                    <td className="p-4">
                                        {products.shop_name || "Unknown"}
                                    </td>
                                    
                                    <td className="p-4">
                                        {products.category_name || "Uncategorized"}
                                    </td>
                                    
                                    <td className="p-4">
                                         ₹{Number(products.price).toFixed(2)}
                                    </td>
                                     
                                    <td className="p-4">
                                        {products.stock}
                                    </td>
                                    
                                    <td className="p-4 capitalize">
                                        {products.status}
                                    </td>

                                    
                                    <td className="p-4">
                                        <select value={products.status}
                                        onChange={(e) => handleStatusChange(products.id, e.target.value)}
                                        className="rounded border p-2">
                                            <option value="pending"> Pending</option>
                                            <option value="approved"> Aprroved</option>
                                            <option value="rjected"> Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}

                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="p-4 text-center">
                                        No products found. 
                                    </td>
                                </tr>
                            )}
                        </tbody>
                        </table>
                </div>
            </div>
        );
};

export default ManageProducts;

