import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminService } from '../api/admin.js';

const AuthContext = createContext();

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { useAuth };

const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already logged in on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const storedAdmin = localStorage.getItem('admin');
        if (storedAdmin) {
          // Verify the session is still valid by checking profile
          try {
            const response = await adminService.getProfile();
            if (response.success) {
              const adminData = JSON.parse(storedAdmin);
              setAdmin(adminData);
              setIsAuthenticated(true);
            } else {
              // Session invalid, clear storage
              localStorage.removeItem('admin');
            }
          } catch (error) {
            // Session invalid, clear storage
            localStorage.removeItem('admin');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('admin');
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (phoneNumber, password) => {
    try {
      const response = await adminService.login({
        phoneNumber,
        password
      });

      if (response.success) {
        const { admin: adminData } = response;
        
        // Store admin info
        localStorage.setItem('admin', JSON.stringify(adminData));

        setAdmin(adminData);
        setIsAuthenticated(true);

        return { success: true };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return {
        success: false,
        message: error.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await adminService.register(userData);

      if (response.success) {
        const { admin: adminData } = response;
        
        // Store admin info
        localStorage.setItem('admin', JSON.stringify(adminData));

        setAdmin(adminData);
        setIsAuthenticated(true);

        return { success: true };
      }
    } catch (error) {
      console.error('Registration failed:', error);
      return {
        success: false,
        message: error.message || 'Registration failed'
      };
    }
  };

  const logout = async () => {
    // Use admin service logout
    await adminService.logout();

    // Clear state
    setAdmin(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await adminService.updateProfile(profileData);

      if (response.success) {
        const updatedAdmin = response.admin;
        localStorage.setItem('admin', JSON.stringify(updatedAdmin));
        setAdmin(updatedAdmin);
        return { success: true };
      }
    } catch (error) {
      console.error('Profile update failed:', error);
      return {
        success: false,
        message: error.message || 'Profile update failed'
      };
    }
  };

  const value = {
    admin,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider };
