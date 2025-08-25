import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  EyeIcon,
  FunnelIcon,
  PencilIcon,
  PlusIcon,
  TagIcon,
  TrashIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTags } from '../hooks/useTags';
import { useTasks } from '../hooks/useTasks';
import LoadingSpinner from './LoadingSpinner';
import Pagination from './Pagination';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select } from './ui/select';

interface TaskListProps {}

const TaskList: React.FC<TaskListProps> = () => {
  const { 
    tasks, 
    loading, 
    filters, 
    pagination, 
    handleFilterChange, 
    handlePageChange, 
    handleClearFilters,
    handleDeleteTask,
    handleToggleStatus 
  } = useTasks();
  
  const { tags } = useTags();
  
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState(filters.search || '');
  const [selectedStatus, setSelectedStatus] = useState(filters.status || '');
  const [selectedPriority, setSelectedPriority] = useState(filters.priority || '');
  const [selectedTag, setSelectedTag] = useState(filters.tag || '');

  useEffect(() => {
    // Update local state when filters change
    setSearchTerm(filters.search || '');
    setSelectedStatus(filters.status || '');
    setSelectedPriority(filters.priority || '');
    setSelectedTag(filters.tag || '');
  }, [filters]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleFilterChange({
      ...filters,
      search: searchTerm,
      status: selectedStatus,
      priority: selectedPriority,
      tag: selectedTag
    });
  };

  const handleClearAllFilters = () => {
    setSearchTerm('');
    setSelectedStatus('');
    setSelectedPriority('');
    setSelectedTag('');
    handleClearFilters();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400 border border-red-200 dark:border-red-800/50';
      case 'medium':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50';
      case 'low':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50';
      default:
        return 'bg-gray-50 text-gray-600 dark:bg-gray-900 dark:text-gray-400 border border-gray-200 dark:border-gray-700/50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border border-orange-200 dark:border-orange-800/50';
      case 'in_progress':
        return 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50';
      case 'completed':
        return 'bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400 border border-green-200 dark:border-green-800/50';
      default:
        return 'bg-gray-50 text-gray-600 dark:bg-gray-900 dark:text-gray-400 border border-gray-200 dark:border-gray-700/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <ClockIcon className="h-4 w-4" />;
      case 'in_progress':
        return <CalendarIcon className="h-4 w-4" />;
      case 'completed':
        return <CheckIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
      <div className="min-h-screen bg-background transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Manage and track your tasks efficiently
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex space-x-3">
              <Button
                  onClick={() => setShowFilters(!showFilters)}
                  variant="outline"
                  className="flex items-center"
              >
                <FunnelIcon className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button asChild>
                <Link to="/tasks/new" className="flex items-center">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  New Task
                </Link>
              </Button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
              <Card className="p-6 bg-card">
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* ...inputs unchanged */}
                  </div>
                  <div className="flex space-x-3">
                    <Button type="submit">
                      Apply Filters
                    </Button>
                    <Button
                        type="button"
                        onClick={handleClearAllFilters}
                        variant="outline"
                        className="flex items-center"
                    >
                      <XMarkIcon className="h-4 w-4 mr-2" />
                      Clear Filters
                    </Button>
                  </div>
                </form>
              </Card>
          )}

          {/* Task Cards */}
          {tasks && tasks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map((task: any) => (
                    <Card key={task.id} className="hover:shadow-md bg-card border-neutal-600 transition-shadow duration-200">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg truncate text-foreground">
                            {task.title}
                          </CardTitle>
                          <div className="flex space-x-2 ml-4">
                            {/* ...buttons unchanged */}
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground text-sm line-clamp-3">
                          {task.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                    <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}
                    >
                      {getStatusIcon(task.status)}
                      <span className="ml-1 capitalize">{task.status?.replace('_', ' ')}</span>
                    </span>
                          <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}
                          >
                      {task.priority} Priority
                    </span>
                        </div>

                        {task.tags && task.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {task.tags.map((tag: any) => (
                                  <span
                                      key={tag.id}
                                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border"
                                      style={{
                                        backgroundColor: `rgba(${parseInt(tag.color.slice(1, 3), 16)},${parseInt(tag.color.slice(3, 5), 16)},${parseInt(tag.color.slice(5, 7), 16)},0.1)`,
                                        borderColor: `rgba(${parseInt(tag.color.slice(1, 3), 16)},${parseInt(tag.color.slice(3, 5), 16)},${parseInt(tag.color.slice(5, 7), 16)},0.3)`,
                                        color: tag.color
                                      }}
                                  >
                          <TagIcon className="h-3 w-3 mr-1" />
                                    {tag.name}
                        </span>
                              ))}
                            </div>
                        )}

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Created: {formatDate(task.created_at)}</span>
                          {task.due_date && (
                              <span className="flex items-center">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        Due: {formatDate(task.due_date)}
                      </span>
                          )}
                        </div>
                      </CardContent>

                      <CardFooter className="pt-3">
                        <Button
                            onClick={() => handleToggleStatus(task.id)}
                            variant={task.status === 'completed' ? 'outline' : 'default'}
                            className="w-full"
                        >
                          {task.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
                        </Button>
                      </CardFooter>
                    </Card>
                ))}
              </div>
          ) : (
              <Card className="text-center py-12 bg-card">
                <CardContent>
                  <div className="mx-auto h-12 w-12 text-muted-foreground mb-4">
                    {/* ...svg unchanged */}
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">No tasks found</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Get started by creating a new task.
                  </p>
                  <Button asChild>
                    <Link to="/tasks/new" className="inline-flex items-center">
                      <PlusIcon className="h-4 w-4 mr-2" />
                      New Task
                    </Link>
                  </Button>
                </CardContent>
              </Card>
          )}

          {/* Pagination */}
          {pagination && pagination.pageCount > 1 && (
              <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.pageCount}
                  onPageChange={handlePageChange}
              />
          )}
        </div>
      </div>
  );
};

export default TaskList;
