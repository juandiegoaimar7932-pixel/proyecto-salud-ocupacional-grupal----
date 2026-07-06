import axios from 'axios';

const api = axios.create({
  baseURL: 'https://proyecto-salud-ocupacional-grupal.onrender.com/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const areasAPI = {
  getAll: () => api.get('/areas'),
  create: (data) => api.post('/areas', data),
  update: (id, data) => api.put(`/areas/${id}`, data),
  delete: (id) => api.delete(`/areas/${id}`),
};

export const trabajadoresAPI = {
  getAll: () => api.get('/trabajadores'),
  getByDNI: (dni) => api.get(`/trabajadores/dni/${dni}`),
  create: (data) => api.post('/trabajadores', data),
  update: (id, data) => api.put(`/trabajadores/${id}`, data),
  delete: (id) => api.delete(`/trabajadores/${id}`),
};

export const campanasAPI = {
  getAll: () => api.get('/campanas'),
  create: (data) => api.post('/campanas', data),
  update: (id, data) => api.put(`/campanas/${id}`, data),
  delete: (id) => api.delete(`/campanas/${id}`),
};

export const asistenciasAPI = {
  register: (data) => api.post('/asistencias/register', data),
  getReport: () => api.get('/asistencias/report'),
  update: (id, data) => api.put(`/asistencias/${id}`, data),
  delete: (id) => api.delete(`/asistencias/${id}`),
};

export default api;
