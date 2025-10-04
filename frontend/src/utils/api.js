import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001'; // Changed to 5001

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Menu API
export const menuAPI = {
  // Get all menu items
  getAllItems: () => api.get('/api/menu'),
  
  // Get menu items by category
  getByCategory: (category) => api.get(`/api/menu?category=${category}`),
  
  // Get featured items
  getFeaturedItems: () => api.get('/api/menu/featured/items'),
  
  // Get categories
  getCategories: () => api.get('/api/menu/categories/list'),
  
  // Get item by ID
  getById: (id) => api.get(`/api/menu/${id}`),
  
  // Create menu item
  create: (menuItemData) => api.post('/api/menu', menuItemData),
};

// Reservations API
export const reservationsAPI = {
  // Create reservation
  create: (reservationData) => api.post('/api/reservations', reservationData),
  
  // Get all reservations
  getAll: () => api.get('/api/reservations'),
  
  // Get reservation by ID
  getById: (id) => api.get(`/api/reservations/${id}`),
  
  // Update reservation status
  updateStatus: (id, status) => api.put(`/api/reservations/${id}/status`, { status }),
};

// Orders API
export const ordersAPI = {
  // Create order
  create: (orderData) => api.post('/api/orders', orderData),
  
  // Get all orders
  getAll: () => api.get('/api/orders'),
  
  // Get order by ID
  getById: (id) => api.get(`/api/orders/${id}`),
  
  // Update order status
  updateStatus: (id, status) => api.put(`/api/orders/${id}/status`, { status }),
};

// Shop API
export const shopAPI = {
  // Get all shop items
  getAllItems: () => api.get('/api/shop'),
  
  // Get shop items by category
  getByCategory: (category) => api.get(`/api/shop?category=${category}`),
  
  // Get featured items
  getFeaturedItems: () => api.get('/api/shop/featured/items'),
  
  // Get categories
  getCategories: () => api.get('/api/shop/categories/list'),
  
  // Get item by ID
  getById: (id) => api.get(`/api/shop/${id}`),
};

// Gallery API
export const galleryAPI = {
  // Get all gallery images
  getAllImages: () => api.get('/api/gallery'),
  
  // Add a new gallery image
  addImage: (imageUrl) => api.post('/api/gallery', { imageUrl }),
  
  // Remove a gallery image
  removeImage: (index) => api.delete(`/api/gallery/${index}`),
};

// Error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;