import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Normalize errors so callers always get a readable message.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while contacting the server.';
    return Promise.reject(new Error(message));
  }
);

export async function fetchDashboardData() {
  const { data } = await api.get('/dashboard');
  return data.data; // { sales, categories }
}
