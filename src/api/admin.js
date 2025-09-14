import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'http://localhost:5000/api';

export const adminService = {
  // Admin Register
  register: async (data) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/register`, data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      return res.data;
    } catch (error) {
      throw error.response?.data || { error: 'Admin registration failed' };
    }
  },

  // Admin Login
  login: async (data) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      return res.data;
    } catch (error) {
      throw error.response?.data || { error: 'Admin login failed' };
    }
  },

  // Get admin profile
  getProfile: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch admin profile' };
    }
  },

  // Update admin profile
  updateProfile: async (data) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/auth/profile`, data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to update admin profile' };
    }
  },

  // Change admin password
  changePassword: async (data) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/auth/change-password`, data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to change password' };
    }
  },

  // Logout admin
  logout: async () => {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
        withCredentials: true
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    localStorage.removeItem('admin');
  },

  // Check if admin is authenticated
  isAuthenticated: () => {
    const admin = localStorage.getItem('admin');
    return !!admin;
  },

  // Get current admin data
  getCurrentAdmin: () => {
    const admin = localStorage.getItem('admin');
    return admin ? JSON.parse(admin) : null;
  },

  // Get all users (admin, subadmin, user)
  getAllUsers: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/all-users`, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch users' };
    }
  },

  // Set user role and permissions (admin only)
  setUserRoleAndPermissions: async (userId, role, permissions = []) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/auth/set-role`,
        { userId, role, permissions },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to update user role/permissions' };
    }
  },

  // Update user (admin only)
  updateUser: async (id, data) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/auth/user/${id}`,
        data,
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to update user' };
    }
  },

  // Delete user (admin only)
  deleteUser: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/auth/user/${id}`, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to delete user' };
    }
  },
};
