import api from "./api";

export const getDashboardStats = async () => {
    const response = await api.get("/admin/dashboard-stats");
    return response.data;
};
// get all user
export const getAllUsers = async () => {
    const response = await api.get("/admin/users");
    return response.data;
};
// update status
export const updateUserStatus = async (id, status) => {
    const response = await api.patch(`/admin/users/${id}/status`, {status});
    return response.data
};
// delete user
export const deleteUser = async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
};

// get all vendors
export const getAllVendors = async () => {
    const response = await api.get("/admin/vendors");
    return response.data;
}
// update vendor approval
export const updateVendorApproval = async (id, approval_status) => {
    const response = await api.patch(`/admin/vendors/${id}/approval`, { approval_status});
    return response.data;
};

// get all products
export const getAllProducts = async () => {
    const response = await api.get("/admin/products");
    return response.data;
};

// update product status
export const updateProductStatus = async (id, status) => {
 const response = await api.patch(`/admin/products/${id}/status`, {status});
 return response.data;
}