import axios, { AxiosResponse } from 'axios';
import { AuditLog, LoginCredentials, RegisterData, Tag, Task, TaskFilters, User } from '../types';

// Create axios instance with default config
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Backend wraps responses in {success, data, message} format
    if (response.data && typeof response.data === 'object' && 'success' in response.data) {
      if (response.data.success && response.data.data !== undefined) {
        return response.data.data;
      }
      // If success is false, still return the wrapped response for error handling
      return response.data;
    }
    // For other responses, return as-is
    return response.data;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    
    // Handle unauthorized requests
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error.response?.data || error);
  }
);

// Task API endpoints
export const taskAPI = {
  // Get all tasks with optional filters
  getTasks: (filters?: TaskFilters): Promise<Task[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.per_page) params.append('per-page', filters.per_page.toString());
    if (filters?.sort) params.append('sort', filters.sort);
    
    return api.get(`/tasks?${params.toString()}`);
  },

  // Get single task
  getTask: (id: number): Promise<Task> => {
    return api.get(`/tasks/${id}`);
  },

  // Create new task
  createTask: (task: Partial<Task>): Promise<Task> => {
    return api.post('/tasks', task);
  },

  // Update existing task
  updateTask: (id: number, task: Partial<Task>): Promise<Task> => {
    return api.put(`/tasks/${id}`, task);
  },

  // Delete task (soft delete)
  deleteTask: (id: number): Promise<void> => {
    return api.delete(`/tasks/${id}`);
  },

  // Toggle task status
  toggleStatus: (id: number): Promise<Task> => {
    return api.patch(`/tasks/${id}/toggle-status`);
  },

  // Restore soft-deleted task
  restoreTask: (id: number): Promise<Task> => {
    return api.patch(`/tasks/${id}/restore`);
  }
};

// Tag API endpoints
export const tagAPI = {
  // Get all tags
  getTags: (): Promise<Tag[]> => {
    return api.get('/tags');
  },

  // Create new tag
  createTag: (tag: Partial<Tag>): Promise<Tag> => {
    return api.post('/tags', tag);
  },

  // Update existing tag
  updateTag: (id: number, tag: Partial<Tag>): Promise<Tag> => {
    return api.put(`/tags/${id}`, tag);
  },

  // Delete tag
  deleteTag: (id: number): Promise<void> => {
    return api.delete(`/tags/${id}`);
  }
};

// Audit Log API endpoints
export const auditAPI = {
  // Get audit logs
  getLogs: (): Promise<AuditLog[]> => {
    return api.get('/task-logs');
  }
};

// Authentication API endpoints
export const authAPI = {
  // Login
  login: (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
    return api.post('/auth/login', credentials);
  },

  // Register
  register: (userData: RegisterData): Promise<{ user: User; token: string }> => {
    return api.post('/auth/register', userData);
  },

  // Logout
  logout: (): Promise<void> => {
    return api.post('/auth/logout');
  },

  // Get current user
  getUser: (): Promise<User> => {
    return api.get('/auth/user');
  }
};

export default api;
