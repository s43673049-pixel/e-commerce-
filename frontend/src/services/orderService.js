import api from "./api";

export const getALLOrders = () => {
    return api.get("/admin/orders");
};

export const updateOrderStatus = (id, order_status) => {
    return api.patch(`/admin/orders/${id}/status` , {
        order_status,
    });
};