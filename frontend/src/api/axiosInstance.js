import axios from 'axios';

/**
 * Axios instance pre-configured for the DataBazaar API.
 * - Base URL pulled from Vite env variable
 * - Attaches Bearer token from localStorage on every request
 * - Handles 401 Unauthorized by clearing auth state and redirecting
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('db_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Auto-logout on token expiry / invalid token
    if (error.response?.status === 401) {
      localStorage.removeItem('db_token');
      localStorage.removeItem('db_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
