import api from './axiosInstance';

/**
 * List orders for the authenticated user.
 * @param {Object} params - status, page
 */
export const getOrders = (params = {}) => api.get('/orders', { params });

/** Get a single order by ID */
export const getOrder = (id) => api.get(`/orders/${id}`);

/** Place a new order */
export const placeOrder = (data) => api.post('/orders', data);

/** Update order status (admin/seller) */
export const updateOrderStatus = (id, status) =>
  api.patch(`/orders/${id}/status`, { status });
