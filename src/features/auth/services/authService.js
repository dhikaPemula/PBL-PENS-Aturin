// authService.js - Fixed Implementation
import axios from 'axios';
import API_CONFIG from './config/api.js';
import { formatGoogleUsername } from '../../../core/utils/userUtils.js';

const api = axios.create(API_CONFIG);

// Interceptor untuk token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/login', credentials);
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await api.post('/register', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      password_confirmation: userData.confirmPassword,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Registration failed');
  }
};

export const sendPasswordResetEmail = async (email) => {
  try {
    const response = await api.post('/forgot-password', { email });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to send reset email');
  }
};

// FIXED: Reset password dengan semua field yang diperlukan
export const resetPassword = async (resetData) => {
  try {
    const response = await api.post('/reset-password', {
      token: resetData.token,
      email: resetData.email,
      password: resetData.password,
      password_confirmation: resetData.passwordConfirmation
    });
    return response.data;
  } catch (error) {
    // Handle validation errors
    if (error.response?.data?.errors) {
      const errors = error.response.data.errors;
      const firstError = Object.values(errors)[0];
      throw new Error(Array.isArray(firstError) ? firstError[0] : firstError);
    }
    throw new Error(error.response?.data?.message || 'Password reset failed');
  }
};

export const logoutUser = async () => {
  try {
    const response = await api.post('/logout');
    localStorage.removeItem('token');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Logout failed');
  }
};

// FIXED: Force reload service worker before OAuth
export const loginWithGoogle = async () => {
  const backendBaseURL = API_CONFIG.baseURL.replace('/api/v1', '');
  
  try {
    // Step 1: Unregister service worker sementara
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      
      // Unregister semua service worker
      await Promise.all(registrations.map(reg => reg.unregister()));
      console.log('Service worker unregistered for OAuth');
      
      // Tunggu sebentar untuk ensure SW benar-benar unregistered
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Step 2: Redirect ke Google OAuth
    const timestamp = new Date().getTime();
    const random = Math.random().toString(36).substring(7);
    window.location.href = `${backendBaseURL}/auth/redirect/google?t=${timestamp}&r=${random}`;
    
  } catch (error) {
    console.error('Error during Google login:', error);
    // Fallback: direct redirect
    window.location.href = `${backendBaseURL}/auth/redirect/google?t=${Date.now()}`;
  }
};

// NEW: Handle callback from Google OAuth
export const handleGoogleCallback = async (token) => {
  try {
    // Simpan token yang didapat dari callback
    localStorage.setItem('token', token);
    return { success: true, token };
  } catch (error) {
    throw new Error('Failed to process Google login');
  }
};

// UTILITY: Preview username yang akan disimpan untuk Google OAuth
export const previewGoogleUsername = (fullName) => {
  return formatGoogleUsername(fullName);
};