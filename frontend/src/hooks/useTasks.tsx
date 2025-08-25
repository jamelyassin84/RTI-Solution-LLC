import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  clearError,
  clearFilters,
  deleteTask,
  fetchTasks,
  selectTasks,
  selectTasksError,
  selectTasksFilters,
  selectTasksLoading,
  selectTasksPagination,
  setFilters,
  setPage,
  toggleTaskStatus
} from '../store/slices/tasksSlice';
import { useAppDispatch, useAppSelector } from './redux';

export const useTasks = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectTasks);
  const loading = useAppSelector(selectTasksLoading);
  const error = useAppSelector(selectTasksError);
  const filters = useAppSelector(selectTasksFilters);
  const pagination = useAppSelector(selectTasksPagination);

  const [lastFilters, setLastFilters] = useState<string | null>(null);

  // Fetch tasks when filters change
  useEffect(() => {
    const filtersString = JSON.stringify(filters);
    if (filtersString !== lastFilters) {
      dispatch(fetchTasks(filters));
      setLastFilters(filtersString);
    }
  }, [dispatch, filters, lastFilters]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleFilterChange = (newFilters: any) => {
    dispatch(setFilters(newFilters));
  };

  const handlePageChange = (page: any) => {
    dispatch(setPage(page));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const handleDeleteTask = async (taskId: any) => {
    try {
      await dispatch(deleteTask(taskId)).unwrap();
      toast.success('Task deleted successfully');
      // Refetch tasks to update the list
      dispatch(fetchTasks(filters));
    } catch (error: any) {
      toast.error((error as any)?.message || 'Failed to delete task');
    }
  };

  const handleToggleStatus = async (taskId: any) => {
    try {
      await dispatch(toggleTaskStatus(taskId)).unwrap();
      toast.success('Task status updated successfully');
      // Refetch tasks to update the list
      dispatch(fetchTasks(filters));
    } catch (error: any) {
      toast.error((error as any)?.message || 'Failed to update task status');
    }
  };

  const refetch = () => {
    dispatch(fetchTasks(filters));
  };

  return {
    tasks,
    loading,
    error,
    filters,
    pagination,
    handleFilterChange,
    handlePageChange,
    handleClearFilters,
    handleDeleteTask,
    handleToggleStatus,
    refetch,
  };
};
