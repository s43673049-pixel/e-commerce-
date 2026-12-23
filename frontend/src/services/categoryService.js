import api from "./api";

export const getAllCategories = () => {
    return api.get("/admin/categories");
};

export const addCategories = (data) => {
    return api.post("/admin/categories", data);
};

export const updateCategories = (id, data) => {
    return api.put(`/admin/categories/${id}`, data);
};

export const deleteCategories = (id) => {
    return api.delete(`/admin/categories/${id}`);
};