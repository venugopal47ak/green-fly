import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 30000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('greenfly_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const productService = {
  async getAll() {
    const response = await apiClient.get('/api/products');
    return response.data;
  },
  async getBySlug(slug) {
    const response = await apiClient.get(`/api/products/${slug}`);
    return response.data;
  },
  async create(data) {
    const response = await apiClient.post('/api/products', data);
    return response.data;
  },
  async update(id, updates) {
    const response = await apiClient.put(`/api/products/${id}`, updates);
    return response.data;
  },
  async delete(id) {
    const response = await apiClient.delete(`/api/products/${id}`);
    return response.data;
  },
};

export const authService = {
  async login(email, password) {
    const response = await apiClient.post('/api/auth/login', { email, password });
    return response.data;
  },
  async register(name, email, password) {
    const response = await apiClient.post('/api/auth/register', { name, email, password });
    return response.data;
  },
};

export const adminService = {
  async getAdmins() {
    const response = await apiClient.get('/api/admin/admins');
    return response.data;
  },
  async addAdmin(adminData) {
    const response = await apiClient.post('/api/admin/admins', adminData);
    return response.data;
  },
  async updateAdmin(id, adminData) {
    const response = await apiClient.put(`/api/admin/admins/${id}`, adminData);
    return response.data;
  },
  async deleteAdmin(id) {
    const response = await apiClient.delete(`/api/admin/admins/${id}`);
    return response.data;
  },
  async getAdminOrders() {
    const response = await apiClient.get('/api/admin/orders');
    return response.data;
  },
};

export const imageService = {
  optimize(url) {
    // Simple optimization - could add Cloudinary transforms
    return url;
  },
};

export const paymentService = {
  async createOrder(amount, receipt) {
    const response = await apiClient.post('/api/payments/create-order', {
      amount,
      receipt,
    });
    return response.data;
  },
  async verifyPayment(verificationData) {
    const response = await apiClient.post('/api/payments/verify', verificationData);
    return response.data;
  },
};

export const orderService = {
  async getAll() {
    const response = await apiClient.get('/api/orders');
    return response.data;
  },
  async placeCodOrder(orderData) {
    const response = await apiClient.post('/api/orders/cod', orderData);
    return response.data;
  },
  async updateStatus(orderId, status) {
    const response = await apiClient.patch(`/api/orders/${orderId}/status`, { status });
    return response.data;
  },
};
