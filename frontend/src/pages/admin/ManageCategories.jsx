import { useEffect, useState } from "react";
import { getAllCategories, addCategories, updateCategories, deleteCategories } from "../../services/categoryService";

const ManageCategories = () => {

    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({ name: "", slug: "", image: "", status: "active",})
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await getAllCategories();
            setCategories(response.data.cartegories || []);
        } catch (error) {
            console.error("Category Error:", error.response?.data || error);
            setError(error.response?.data?.message || "Unable to fetch categories");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() =>  {
        fetchCategories
    }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "name" && !editingId
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      slug: "",
      image: "",
      status: "active",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateCategories(editingId, formData);
        alert("Category updated successfully!");
      } else {
        await addCategories(formData);
        alert("Category added successfully!");
      }

      resetForm();
      setError("");
      fetchCategories();
    } catch (error) {
      console.error("Save Category Error:", error.response?.data || error);
      setError(error.response?.data?.message || "Unable to save category");
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);

    setFormData({
      name: category.name,
      slug: category.slug,
      image: category.image || "",
      status: category.status,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await deleteCategories(id);
      alert("Category deleted successfully!");
      fetchCategories();
    } catch (error) {
      console.error("Delete Category Error:", error.response?.data || error);
      setError(
        error.response?.data?.message || "Unable to delete category"
      );
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Manage Categories
      </h1>

      {error && (
        <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      {/* Category Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="mb-4 text-xl font-semibold">
          {editingId ? "Edit Category" : "Add New Category"}
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            name="slug"
            placeholder="Category Slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL (optional)"
            value={formData.image}
            onChange={handleChange}
            className="rounded-lg border p-3"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="rounded-lg border p-3"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            {editingId ? "Update Category" : "Add Category"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg bg-gray-500 px-6 py-3 text-white hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Categories Table */}
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  Loading categories...
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="border-t">
                  <td className="p-4">{category.id}</td>
                  <td className="p-4 font-medium">{category.name}</td>
                  <td className="p-4">{category.slug}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        category.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {category.status}
                    </span>
                  </td>
                  <td className="space-x-2 p-4">
                    <button
                      onClick={() => handleEdit(category)}
                      className="rounded bg-blue-100 px-3 py-2 text-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(category.id)}
                      className="rounded bg-red-100 px-3 py-2 text-red-700"
                    >
                      Delete
                    </button>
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

export default ManageCategories;