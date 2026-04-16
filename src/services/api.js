import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mk-tuition-point.vercel.app/api', // Vercel backend URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
