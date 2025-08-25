export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  created_at: string;
  updated_at: string;
  user_id: number;
  tags: Tag[];
}

export interface Tag {
  id: number;
  name: string;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: number;
  action: string;
  model_type: string;
  model_id: number;
  old_values?: Record<string, any>;
  new_values?: Record<string, any>;
  created_at: string;
  user_id: number;
  user?: User;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  pagination?: {
    page: number;
    pageCount: number;
    totalCount: number;
    perPage: number;
  };
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface TaskFilters {
  search?: string;
  status?: string;
  priority?: string;
  tag?: string;
  due_date_from?: string;
  due_date_to?: string;
  page?: number;
  per_page?: number;
  sort?: string;
}

export interface FormErrors {
  [key: string]: string;
}
