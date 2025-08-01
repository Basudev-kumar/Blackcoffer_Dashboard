import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);

    // Add this validation
    if (!response.data || typeof response.data !== 'object') {
      throw new Error('Invalid API response format');
    }

    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Get filter options
  getFilterOptions: async () => {
    try {
      const response = await api.get('/filters');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch filter options: ${error.message}`);
    }
  },

  // Get analytics data with filters
  getAnalytics: async (filters = {}) => {
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => 
          value !== null && value !== undefined && value !== ''
        )
      );
      
      const params = Object.keys(cleanFilters).length > 0 
        ? { filter: JSON.stringify(cleanFilters) }
        : {};

      const response = await api.get('/analytics', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch analytics: ${error.message}`);
    }
  },

  // Get all data with filters
  getAllData: async (filters = {}) => {
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => 
          value !== null && value !== undefined && value !== ''
        )
      );

      const response = await api.get('/', { 
        params: Object.keys(cleanFilters).length > 0 ? cleanFilters : {}
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch data: ${error.message}`);
    }
  }
};

export default api;