import axios from 'axios';

export const TOKEN_STORAGE_KEY = '3w_social_token';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getErrorMessage = (
  error,
  fallback = 'Something went wrong. Please try again.'
) => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === 'ERR_NETWORK') {
    return 'Unable to connect to the server. Please check your connection.';
  }
  return error?.message || fallback;
};

export default api;
