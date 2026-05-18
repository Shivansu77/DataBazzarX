import api from './axiosInstance';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');

/**
 * List products with optional filters.
 * @param {Object} params - category, featured, search, sort_by, sort_dir, per_page, page
 */
export const getProducts = (params = {}) => api.get('/products', { params });

/** Get a single product by ID */
export const getProduct = (id) => api.get(`/products/${id}`);

/** Create a new shared market record */
export const createProduct = (data) => api.post('/products', data);

/** Update an existing product */
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);

/** Soft-delete (deactivate) a product */
export const deleteProduct = (id) => api.delete(`/products/${id}`);

/** Build a public CSV export URL for shared market records */
export const getProductsCsvUrl = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined && value !== false) {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return `${apiBaseUrl}/products/export/csv${query ? `?${query}` : ''}`;
};
