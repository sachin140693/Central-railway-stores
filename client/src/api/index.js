import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to admin requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// ── Public APIs ────────────────────────────────────────────────

export const documentsApi = {
  getCirculars: (params) => api.get('/documents/circulars', { params }),
  getStoresInstructions: (params) => api.get('/documents/stores-instructions', { params }),
  getRbInstructions: (params) => api.get('/documents/rb-instructions', { params }),
  getJpos: (params) => api.get('/documents/jpos', { params }),
  getAchievements: (params) => api.get('/documents/achievements', { params }),
  getTransferOrders: (params) => api.get('/documents/transfer-orders', { params }),
  getWorkDistribution: (params) => api.get('/documents/work-distribution', { params }),
  getMeetingMinutes: (params) => api.get('/documents/meeting-minutes', { params }),
  getInspections: (params) => api.get('/documents/inspections', { params }),
  getLatest: () => api.get('/documents/latest'),
};

export const officersApi = {
  getAll: (params) => api.get('/officers', { params }),
};

export const orgApi = {
  getDetails: () => api.get('/org'),
};

// ── Admin APIs ────────────────────────────────────────────────

export const authApi = {
  login: (credentials) => api.post('/admin/auth/login', credentials),
  me: () => api.get('/admin/auth/me'),
};

export const adminDocumentsApi = {
  getAll: (type, params) => api.get(`/admin/documents/${type}`, { params }),

  create: (type, formData) =>
    api.post(`/admin/documents/${type}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  update: (type, id, formData) =>
    api.put(`/admin/documents/${type}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  delete: (type, id) => api.delete(`/admin/documents/${type}/${id}`),
};

export const adminOfficersApi = {
  getAll: () => api.get('/admin/officers'),
  create: (data) => api.post('/admin/officers', data),
  update: (id, data) => api.put(`/admin/officers/${id}`, data),
  delete: (id) => api.delete(`/admin/officers/${id}`),
};

export const adminOrgApi = {
  getDetails: () => api.get('/admin/org'),
  update: (key, value) => api.put(`/admin/org/${key}`, { value }),
};

export default api;
