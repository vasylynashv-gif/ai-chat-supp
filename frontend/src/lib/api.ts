import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API endpoints
export const apiEndpoints = {
  // Auth
  login: '/auth/login',
  register: '/auth/register',
  
  // AI Chat
  aiChat: '/ai-chat',
  
  // Customers
  customers: '/customers',
  
  // Appointments
  appointments: '/appointments',
  
  // Stats
  statsOverview: '/stats/overview',
  statsGraph: '/stats/graph',
};