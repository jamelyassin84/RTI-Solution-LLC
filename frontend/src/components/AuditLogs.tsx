import { useCallback, useEffect, useState } from 'react';
import { auditAPI } from '../services/api';
import { AuditLog } from '../types';
import LoadingSpinner from './LoadingSpinner';
import Pagination from './Pagination';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

const AuditLogs = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    action: '',
    model_type: '',
    start_date: '',
    end_date: ''
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 20
  });

  const loadLogs = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      const response = await auditAPI.getLogs();
      setLogs(Array.isArray(response) ? response : []);
      setPagination({
        currentPage: 1,
        totalPages: 1,
        totalItems: Array.isArray(response) ? response.length : 0,
        itemsPerPage: 20
      });
    } catch (error) {
      console.error('Error loading audit logs:', error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLogs().then( );
  }, [loadLogs]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    loadLogs(1).then( );
  };

  const handlePageChange = (page: number) => {
    loadLogs(page).then( );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getActionBadgeColor = (action: string) => {
    switch (action?.toLowerCase()) {
      case 'create':
        return 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border border-green-500/20';
      case 'update':
        return 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-500/20';
      case 'delete':
        return 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-500/20';
      case 'toggle_status':
        return 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border border-purple-500/20';
      default:
        return 'bg-muted text-muted-foreground border border-border';
    }
  };

  const getEntityBadgeColor = (entityType: string) => {
    switch (entityType?.toLowerCase()) {
      case 'task':
        return 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-500/20';
      case 'tag':
        return 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border border-yellow-500/20';
      case 'user':
        return 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border border-indigo-500/20';
      default:
        return 'bg-muted text-muted-foreground border border-border';
    }
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Audit Logs</h1>
          <p className="mt-2 text-sm text-muted-foreground">Track all changes and activities in the system</p>
        </div>

        {/* Filters */}
        <Card className={'bg-card'}>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="action">Action</Label>
                <select
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                  value={filters.action}
                  onChange={(e) => handleFilterChange('action', e.target.value)}
                >
                  <option value="">All Actions</option>
                  <option value="create">Create</option>
                  <option value="update">Update</option>
                  <option value="delete">Delete</option>
                  <option value="toggle_status">Toggle Status</option>
                </select>
              </div>

              <div>
                <Label htmlFor="model_type">Entity Type</Label>
                <select
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                  value={filters.model_type}
                  onChange={(e) => handleFilterChange('model_type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="task">Task</option>
                  <option value="tag">Tag</option>
                  <option value="user">User</option>
                </select>
              </div>

              <div>
                <Label htmlFor="start_date">Start Date</Label>
                <Input
                  type="date"
                  value={filters.start_date}
                  onChange={(e) => handleFilterChange('start_date', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="end_date">End Date</Label>
                <Input
                  type="date"
                  value={filters.end_date}
                  onChange={(e) => handleFilterChange('end_date', e.target.value)}
                />
              </div>

              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  className="w-full"
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
      </Card>

        {/* Logs List */}
        <Card className={`bg-card`}>
          <CardHeader>
            <CardTitle>
              Activity Log ({pagination.totalItems} entries)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingSpinner />
            ) : logs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No audit logs found.</p>
                <p className="text-sm text-muted-foreground mt-1">Activity will appear here as users interact with the system.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getActionBadgeColor(log.action)}`}>
                            {log.action.replace('_', ' ')?.toUpperCase()}
                          </span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getEntityBadgeColor(log.model_type)}`}>
                            {log.model_type?.toUpperCase()}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            ID: {log.model_id}
                          </span>
                        </div>
                        
                        <p className="text-sm text-foreground mb-1">
                          <span className="font-medium">{log.user?.username || 'Unknown User'}</span> {log.action.replace('_', ' ')} {log.model_type} #{log.model_id}
                        </p>
                        
                        {(log.old_values || log.new_values) && (
                          <div className="text-xs text-muted-foreground mt-2">
                            <span className="font-medium">Changes:</span>
                            <div className="bg-muted p-2 rounded mt-1 overflow-x-auto space-y-1">
                              {log.old_values && (
                                <div>
                                  <span className="font-medium text-red-600">Old:</span>
                                  <pre className="text-xs">{JSON.stringify(log.old_values, null, 2)}</pre>
                                </div>
                              )}
                              {log.new_values && (
                                <div>
                                  <span className="font-medium text-green-600">New:</span>
                                  <pre className="text-xs">{JSON.stringify(log.new_values, null, 2)}</pre>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div className="text-right text-xs text-muted-foreground ml-4">
                        <div>{formatDate(log.created_at)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          {!loading && logs.length > 0 && pagination.totalPages > 1 && (
            <div className="mt-6">
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default AuditLogs;
