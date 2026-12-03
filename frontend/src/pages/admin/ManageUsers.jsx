import { useEffect, useState } from "react";
import { getAllUsers, updateUserStatus, deleteUser } from "../../services/adminService";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchUsers = async () => {
            try {
                const data = await getAllUsers();
                setUsers(data.users);
            } catch (error) {
                console.error("Users Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());

        const matchesRole = role === "all" || user.role === role;

        return matchesSearch && matchesRole;
    });

    if (loading) {
        return <p>Loading users...</p>;
    }

    const handleStatusChange = async (id, status) => {
        try {
            await updateUserStatus(id, status);
                setUsers((prevUsers) => prevUsers.map((user) => user.id === id ? {...user, status } : user));

                alert("user status updated successfully");
         } catch (error) {
                alert(error.response?.data?.message || "Update failed");
            }
        };

        const handleDelete = async (id) => {
            const confirmed = window.confirm("Are you sure you want to delete this user?");

            if(!confirmed) return;

            try {
                await deleteUser(id);
                setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));

                alert("User deleted successfully");
            } catch(error) {
                alert(error.response?.data?.message || "Delete Failed")
            }
        };


    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">Manage Users</h1>

            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                <input
                    type="text"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="rounded-lg border bg-white p-3"
                />

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="rounded-lg border bg-white p-3"
                >
                    <option value="all">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="vendor">Vendor</option>
                    <option value="customer">Customer</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-xl bg-white shadow">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className="border-t">
                                <td className="p-4">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4">{user.phone || "-"}</td>
                                <td className="p-4 capitalize">{user.role}</td>
                                <td className="p-4">
                                    <select value={user.status}
                                    onChange={(e) => handleStatusChange(user.id, e.target.value)}
                                    className="rounded border p-2"
                                    disabled={user.role === "admin"}>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="blocked">Blocked</option>
                                    </select>
                                    </td>

                                    <td className="p-4">
                                        {user.role !== "admin" && (
                                            <button onClick={() => handleDelete(user.id)}
                                            className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700">Delete</button>
                                        )}
                                    </td>
                            </tr>
                        ))}

                        {filteredUsers.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-4 text-center">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;