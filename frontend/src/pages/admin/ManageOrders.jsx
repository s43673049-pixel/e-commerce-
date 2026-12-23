import { useEffect, useState } from "react";
import { getALLOrders, updateOrderStatus } from "../../services/orderService";

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await getALLOrders();
            setOrders(response.data.orders || []);
            setError("");
        } catch (err) {
            console.err("Order Errror:", error.response?.data || err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchOrders;
    }, []);

    const handleStatusChange = async(id, status) => {
        try {
            await updateOrderStatus(id, status);

            setOrders((prevOrders) => prevOrders.map((order) => order.id === id ? {...order, order_status: status} : order) );

            alert("Order status update successfully!");
        } catch (err) {
            console.err("Update Order Error:", err.response?.data || err);

           setError(
        error.response?.data?.message || "Unable to update order status"
      );
     }
    };
     const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      case "shipped":
        return "bg-blue-100 text-blue-700";

      case "processing":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Manage Orders
      </h1>

      {error && (
        <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Total</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Order Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="p-6 text-center">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="p-6 text-center text-gray-500"
                >
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="p-4 font-medium">
                    #{order.id}
                  </td>

                  <td className="p-4">
                    {order.customer_name}
                  </td>

                  <td className="p-4">
                    {order.customer_email}
                  </td>

                  <td className="p-4">
                    ₹{Number(order.total_amount).toFixed(2)}
                  </td>

                  <td className="p-4">
                    {order.payment_status}
                  </td>

                  <td className="p-4">
                    <select
                      value={order.order_status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className={`rounded-lg border p-2 ${getStatusColor(
                        order.order_status
                      )}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="p-4">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;
