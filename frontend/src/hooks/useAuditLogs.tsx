import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  clearError,
  fetchAuditLogs,
  selectAuditLogs,
  selectAuditLogsError,
  selectAuditLogsLoading,
  selectAuditLogsPagination
} from '../store/slices/auditLogsSlice';
import { useAppDispatch, useAppSelector } from './redux';

interface AuditLogFilters {
  search?: string;
  action?: string;
  startDate?: string;
  endDate?: string;
}

export const useAuditLogs = () => {
  const dispatch = useAppDispatch();
  const auditLogs = useAppSelector(selectAuditLogs);
  const loading = useAppSelector(selectAuditLogsLoading);
  const error = useAppSelector(selectAuditLogsError);
  const pagination = useAppSelector(selectAuditLogsPagination);
  
  const [filters, setFilters] = useState<AuditLogFilters>({});
  const [lastFilters, setLastFilters] = useState<string | null>(null);

  // Fetch audit logs when filters change
  useEffect(() => {
    const filtersString = JSON.stringify(filters);
    if (filtersString !== lastFilters) {
      dispatch(fetchAuditLogs(filters as Record<string, any>));
      setLastFilters(filtersString);
    }
  }, [dispatch, filters, lastFilters]);

  // Show error toast
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleFilterChange = (newFilters: Partial<AuditLogFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  const refetch = () => {
    dispatch(fetchAuditLogs(filters as Record<string, any>));
  };

  return {
    auditLogs,
    loading,
    error,
    pagination,
    filters,
    handleFilterChange,
    handlePageChange,
    clearFilters,
    refetch,
  };
};

export default useAuditLogs;
