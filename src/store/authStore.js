import { create } from 'zustand';
import api from '../services/api';

export const useAuthStore = create((set) => ({
  user: null,
  userData: null,
  loading: true,
  isAdmin: false,

  initializeAuth: () => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const data = JSON.parse(userInfo);
      set({ 
        user: data, 
        userData: data, 
        isAdmin: data.role === 'admin', 
        loading: false 
      });
    } else {
      set({ user: null, userData: null, isAdmin: false, loading: false });
    }
    // Return a dummy unsubscribe function for compatibility with App.jsx
    return () => {};
  },

  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      set({ 
        user: data, 
        userData: data, 
        isAdmin: data.role === 'admin', 
        loading: false 
      });
      return data;
    } catch (error) {
      set({ loading: false });
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },

  register: async (name, email, password) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      set({ 
        user: data, 
        userData: data, 
        isAdmin: data.role === 'admin', 
        loading: false 
      });
      return data;
    } catch (error) {
      set({ loading: false });
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  },

  logout: () => {
    localStorage.removeItem('userInfo');
    set({ user: null, userData: null, isAdmin: false, loading: false });
  }
}));
