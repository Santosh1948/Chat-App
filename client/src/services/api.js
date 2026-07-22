import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

const API = axios.create({
  baseURL: `${API_URL}/api`,
});

// Interceptor to attach JWT token to every request
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('chat-user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth Services
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (userData) => API.post('/auth/login', userData);
export const getMe = () => API.get('/auth/me');

// User Services
export const getUsers = () => API.get('/users');

// Message Services
export const getMessages = (userId) => API.get(`/messages/${userId}`);
export const sendMessage = (userId, messageData) => API.post(`/messages/send/${userId}`, messageData);

export default API;
