const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8090';
const API_PREFIX = import.meta.env.VITE_API_PREFIX || '/api';

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  PREFIX: API_PREFIX,
  ENDPOINTS: {
    // Product endpoints
    PRODUCTS: {
      ADD: '/products',
      GET: '/products',
      GET_BY_ID: (id: string) => `/getproduct/${id}`,
      UPDATE: (id: string) => `/updateproduct/${id}`,
      DELETE: (id: string) => `/deleteproduct/${id}`,
    },
    // Category endpoints
    CATEGORIES: {
      ADD: '/categories',
      GET: '/categories',
      GET_BY_ID: (id: string) => `/getcategory/${id}`,
      UPDATE: (id: string) => `/updatecategory/${id}`,
      DELETE: (id: string) => `/deletecategory/${id}`,
    },
    // Orders endponits
    ORDERS: {
      ADD: '/orders',
    }
  },
};

export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${API_CONFIG.PREFIX}${endpoint}`;
};