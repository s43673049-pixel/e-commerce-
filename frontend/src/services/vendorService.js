import api from "./api";

export const getMyShop = async () => {
    const response = await api.get("/vendor/shop");
    return response.data;
};

export const updateMyShop = async (shopdata) => {
    const response = await api.put("/vendor/shop", shopdata)
    return response.data;
}