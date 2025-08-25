import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { auditAPI } from '../../services/api';
import { AuditLog } from '../../types';
import { RootState } from '../store';

interface AuditLogsState {
  items: AuditLog[];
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
export const fetchAuditLogs = createAsyncThunk<
  AuditLog[],
  Record<string, any> | undefined,
  { rejectValue: string }
>(
  'auditLogs/fetchAuditLogs',
  async (params, { rejectWithValue }) => {
    try {
      const response = await auditAPI.getLogs();
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch audit logs');
    }
  }
);

const initialState: AuditLogsState = {
  items: [],
  pagination: {
    page: 1,
    pageCount: 1,
    totalCount: 0,
    perPage: 10,
  },
  loading: false,
  error: null,
};

const auditLogsSlice = createSlice({
  name: 'auditLogs',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch audit logs
      .addCase(fetchAuditLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload || [];
        state.pagination = {
          page: 1,
          pageCount: 1,
          totalCount: action.payload?.length || 0,
          perPage: 50,
        };
      })
      .addCase(fetchAuditLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch audit logs';
      });
  },
});

export const { clearError } = auditLogsSlice.actions;

// Selectors
export const selectAuditLogs = (state: RootState) => state.auditLogs.items;
export const selectAuditLogsLoading = (state: RootState) => state.auditLogs.loading;
export const selectAuditLogsError = (state: RootState) => state.auditLogs.error;
export const selectAuditLogsPagination = (state: RootState) => state.auditLogs.pagination;

export default auditLogsSlice.reducer;
