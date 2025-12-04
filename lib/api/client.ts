import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bartop-p.up.railway.app/api';

// Create axios instance
export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Flag to prevent clearing auth during login process
let isLoggingIn = false;
let loginTimeout: NodeJS.Timeout | null = null;

// Request interceptor to add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const isAuthEndpoint = config.url?.includes('/auth/login') || config.url?.includes('/auth/register');
      
      // Mark as logging in if it's an auth endpoint
      if (isAuthEndpoint) {
        isLoggingIn = true;
        // Clear any existing timeout
        if (loginTimeout) {
          clearTimeout(loginTimeout);
        }
        // Reset flag after a delay (enough time for login to complete)
        loginTimeout = setTimeout(() => {
          isLoggingIn = false;
        }, 10000);
        
        // IMPORTANT: Don't add token to auth endpoints (login/register)
        // These endpoints should NOT have Authorization header
        return config;
      }
      
      // For all other endpoints, add token if available
      const token = localStorage.getItem('auth_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    // If it's a successful auth response, mark login as complete
    if (response.config.url?.includes('/auth/login') || response.config.url?.includes('/auth/register')) {
      if (loginTimeout) {
        clearTimeout(loginTimeout);
      }
      // Give a small delay before allowing logout detection
      setTimeout(() => {
        isLoggingIn = false;
      }, 2000);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and notify the app
      // BUT don't clear if we're in the middle of logging in
      if (typeof window !== 'undefined' && !isLoggingIn) {
        const currentPath = window.location.pathname;
        // Only clear if we're not already on login page
        if (!currentPath.startsWith('/login') && !currentPath.startsWith('/register')) {
          // Clear storage
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_data');
          localStorage.removeItem('auth-storage');
          
          // Dispatch a custom event to notify the app (layout will handle redirect)
          window.dispatchEvent(new CustomEvent('auth:logout'));
        }
      }
    }
    return Promise.reject(error);
  }
);

// Helper function to build image URLs
export const buildImageUrl = (url: string | null | undefined): string => {
  if (!url) return '';
  
  // If already absolute URL, return as is
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  
  // Build full URL
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'https://bartop-p.up.railway.app';
  const relativeUrl = url.startsWith('/') ? url : `/${url}`;
  return `${baseUrl}${relativeUrl}`;
};
