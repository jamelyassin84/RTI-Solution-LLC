import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiCall = async (apiFunction: () => Promise<any>, showSuccessMessage = false, successMessage = 'Operation completed successfully') => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiFunction();
      
      if (showSuccessMessage) {
        toast.success(successMessage);
      }
      
      return result;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    loading,
    error,
    apiCall,
    clearError,
  };
};

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const { apiCall, loading, error } = useApi();

  const login = async (credentials: any) => {
    const response = await apiCall(
      () => api.post('/auth/login', credentials),
      true,
      'Login successful'
    );
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setIsAuthenticated(true);
      setUser(response.data.user);
    }
    
    return response.data;
  };

  const register = async (userData: any) => {
    const response = await apiCall(
      () => api.post('/auth/register', userData),
      true,
      'Registration successful'
    );
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setIsAuthenticated(true);
      setUser(response.data.user);
    }
    
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
    toast.success('Logout successful');
  };

  const initAuth = () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      } catch {
        logout();
      }
    }
  };

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    register,
    logout,
    initAuth,
  };
};
