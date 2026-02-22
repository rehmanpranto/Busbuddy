import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verifyEmail: (token) => api.get(`/auth/verify-email/${token}`),
  resendVerification: (email) => api.post('/auth/resend-verification', { email }),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout')
};

// User APIs
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  addRoute: (routeId) => api.post(`/users/routes/${routeId}`),
  removeRoute: (routeId) => api.delete(`/users/routes/${routeId}`),
  getMySchedules: () => api.get('/users/my-schedules')
};

// Route APIs
export const routeAPI = {
  getAll: () => api.get('/routes'),
  getById: (id) => api.get(`/routes/${id}`),
  getNextBus: (id) => api.get(`/routes/${id}/next-bus`)
};

// Schedule APIs
export const scheduleAPI = {
  getByRoute: (routeId, date) => api.get(`/schedules/route/${routeId}`, { params: { date } }),
  getToday: () => api.get('/schedules/today'),
  getCountdown: () => api.get('/schedules/countdown')
};

// Admin APIs
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getRoutes: () => api.get('/admin/routes'),
  createRoute: (data) => api.post('/admin/routes', data),
  updateRoute: (id, data) => api.put(`/admin/routes/${id}`, data),
  deleteRoute: (id) => api.delete(`/admin/routes/${id}`),
  getRouteStats: (id) => api.get(`/admin/routes/${id}`),
  getStudents: () => api.get('/admin/students'),
  createSchedule: (data) => api.post('/admin/schedules', data)
};

export default api;
