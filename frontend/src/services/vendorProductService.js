import api from "./api";

// get
export const getMyProducts = async () => {
    const response = await api.get("vendor/products");
    return response.data;
}

export const addProducts = async (productData) => {
    const response = await api.post("vendor/products", productData);
    return response.data;
}

export const updateProducts = async (id, productData) => {
    const response = await api.put(`vendor/products/${id}`, productData);
    return response.data;
}

export const deleteProducts = async (id) => {
    const response = await api.delete(`vendor/products/${id}`);
    return response.data;
}