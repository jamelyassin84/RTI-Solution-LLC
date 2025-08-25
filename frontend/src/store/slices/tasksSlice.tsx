import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { taskAPI } from '../../services/api';
import { Task, TaskFilters } from '../../types';
import { RootState } from '../store';

interface TasksState {
  items: Task[];
  currentTask: Task | null;
  filters: TaskFilters;
  pagination: {
    page: number;
    pageCount: number;
    totalCount: number;
    perPage: number;
  };
  loading: boolean;
  error: string | null;
}

// Async thunks for API calls
export const fetchTasks = createAsyncThunk<
  Task[],
  TaskFilters | undefined,
  { rejectValue: string }
>(
  'tasks/fetchTasks',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await taskAPI.getTasks(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch tasks');
    }
  }
);

export const fetchTaskById = createAsyncThunk<
  Task,
  number,
  { rejectValue: string }
>(
  'tasks/fetchTaskById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await taskAPI.getTask(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch task');
    }
  }
);

export const createTask = createAsyncThunk<
  Task,
  Partial<Task>,
  { rejectValue: string }
>(
  'tasks/createTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await taskAPI.createTask(taskData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to create task');
    }
  }
);

export const updateTask = createAsyncThunk<
  Task,
  { id: number; taskData: Partial<Task> },
  { rejectValue: string }
>(
  'tasks/updateTask',
  async ({ id, taskData }, { rejectWithValue }) => {
    try {
      const response = await taskAPI.updateTask(id, taskData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to update task');
    }
  }
);

export const deleteTask = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>(
  'tasks/deleteTask',
  async (id, { rejectWithValue }) => {
    try {
      await taskAPI.deleteTask(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to delete task');
    }
  }
);

export const toggleTaskStatus = createAsyncThunk<
  Task,
  number,
  { rejectValue: string }
>(
  'tasks/toggleTaskStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await taskAPI.toggleStatus(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to toggle task status');
    }
  }
);

export const restoreTask = createAsyncThunk<
  Task,
  number,
  { rejectValue: string }
>(
  'tasks/restoreTask',
  async (id, { rejectWithValue }) => {
    try {
      const response = await taskAPI.restoreTask(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to restore task');
    }
  }
);

const initialState: TasksState = {
  items: [],
  currentTask: null,
  filters: {
    status: '',
    priority: '',
    search: '',
    tag: '',
    due_date_from: '',
    due_date_to: '',
    page: 1,
    per_page: 10,
  },
  pagination: {
    page: 1,
    pageCount: 1,
    totalCount: 0,
    perPage: 10,
  },
  loading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<TaskFilters>>) => {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        status: '',
        priority: '',
        search: '',
        tag: '',
        due_date_from: '',
        due_date_to: '',
        page: 1,
        per_page: 10,
      };
    },
    clearCurrentTask: (state) => {
      state.currentTask = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload || [];
        state.pagination = {
          page: 1,
          pageCount: 1,
          totalCount: action.payload?.length || 0,
          perPage: 20,
        };
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch tasks';
      })
      
      // Fetch single task
      .addCase(fetchTaskById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTask = action.payload;
      })
      .addCase(fetchTaskById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch task';
      })
      
      // Create task
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to create task';
      })
      
      // Update task
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTask = action.payload;
        const index = state.items.findIndex(task => task.id === updatedTask.id);
        if (index !== -1) {
          state.items[index] = updatedTask;
        }
        if (state.currentTask && state.currentTask.id === updatedTask.id) {
          state.currentTask = updatedTask;
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update task';
      })
      
      // Delete task
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(task => task.id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete task';
      })
      
      // Toggle task status
      .addCase(toggleTaskStatus.fulfilled, (state, action) => {
        const updatedTask = action.payload;
        const index = state.items.findIndex(task => task.id === updatedTask.id);
        if (index !== -1) {
          state.items[index] = updatedTask;
        }
        if (state.currentTask && state.currentTask.id === updatedTask.id) {
          state.currentTask = updatedTask;
        }
      })
      
      // Restore task
      .addCase(restoreTask.fulfilled, (state, action) => {
        const restoredTask = action.payload;
        state.items.unshift(restoredTask);
      });
  },
});

export const { setFilters, setPage, clearFilters, clearCurrentTask, clearError } = tasksSlice.actions;

// Selectors
export const selectTasks = (state: RootState) => state.tasks.items;
export const selectCurrentTask = (state: RootState) => state.tasks.currentTask;
export const selectTasksLoading = (state: RootState) => state.tasks.loading;
export const selectTasksError = (state: RootState) => state.tasks.error;
export const selectTasksFilters = (state: RootState) => state.tasks.filters;
export const selectTasksPagination = (state: RootState) => state.tasks.pagination;

export default tasksSlice.reducer;
