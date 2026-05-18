import api from './axiosInstance';

/** Register a new user */
export const register = (data) => api.post('/auth/register', data);

/** Login with email + password */
export const login = (data) => api.post('/auth/login', data);

/** Logout (revoke current token) */
export const logout = () => api.post('/auth/logout');

/** Get authenticated user profile */
export const getMe = () => api.get('/auth/me');
