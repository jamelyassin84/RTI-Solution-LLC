import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { Task } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const TaskDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      try {
        setLoading(true);
        setError(null);
        const taskData = await taskAPI.getTask(parseInt(id!));
        setTask(taskData);
      } catch (err: any) {
        console.error('Error loading task:', err);
        setError(err.response?.data?.message || err.message || 'Failed to load task');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadTask();
    }
  }, [id]);

  const refetchTask = async () => {
    try {
      const taskData = await taskAPI.getTask(parseInt(id!));
      setTask(taskData);
    } catch (err: any) {
      console.error('Error reloading task:', err);
    }
  };

  const handleStatusToggle = async () => {
    if (!task) return;

    try {
      setUpdating(true);
      await taskAPI.toggleStatus(task.id);
      await refetchTask(); // Reload task to get updated data
    } catch (err: any) {
      console.error('Error toggling status:', err);
      setError(err.response?.data?.message || err.message || 'Failed to update task status');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!task) return;
    
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setUpdating(true);
      await taskAPI.deleteTask(task.id);
      navigate('/tasks');
    } catch (err: any) {
      console.error('Error deleting task:', err);
      setError(err.response?.data?.message || err.message || 'Failed to delete task');
      setUpdating(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border border-yellow-500/20';
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-500/20';
      case 'completed':
        return 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border border-green-500/20';
      default:
        return 'bg-muted text-muted-foreground border border-border';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border border-yellow-500/20';
      case 'high':
        return 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-500/20';
      default:
        return 'bg-muted text-muted-foreground border border-border';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !task) {
    return (
      <div className="max-w-4xl mx-auto">
        <Alert variant="destructive">
          <AlertDescription>{error || 'Task not found'}</AlertDescription>
        </Alert>
        <div className="mt-4">
          <Button variant="outline" asChild>
            <Link to="/tasks">Back to Tasks</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Task Details</h1>
        <div className="flex items-center space-x-3">
          <Button variant="outline" asChild>
            <Link to="/tasks">Back to Tasks</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={`/tasks/${task.id}/edit`}>Edit Task</Link>
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Task Information Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl">{task.title}</CardTitle>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(task.status)}`}>
                {task.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                {task.priority.toUpperCase()} PRIORITY
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Description */}
          {task.description && (
            <div>
              <h3 className="font-medium text-foreground mb-2">Description</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{task.description}</p>
            </div>
          )}

          {/* Due Date */}
          {task.due_date && (
            <div>
              <h3 className="font-medium text-foreground mb-2">Due Date</h3>
              <p className="text-muted-foreground">{formatDate(task.due_date)}</p>
            </div>
          )}

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div>
              <h3 className="font-medium text-foreground mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border"
                    style={{ 
                      backgroundColor: tag.color + '20', 
                      borderColor: tag.color,
                      color: tag.color 
                    }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <h3 className="font-medium text-foreground mb-1">Created</h3>
              <p className="text-sm text-muted-foreground">{formatDate(task.created_at)}</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Last Updated</h3>
              <p className="text-sm text-muted-foreground">{formatDate(task.updated_at)}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3 pt-4 border-t border-border">
            <Button
              onClick={handleStatusToggle}
              disabled={updating}
              variant={task.status === 'completed' ? 'outline' : 'default'}
            >
              {updating ? 'Updating...' : 
               task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
            </Button>
            
            <Button
              onClick={handleDelete}
              disabled={updating}
              variant="destructive"
            >
              {updating ? 'Deleting...' : 'Delete Task'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaskDetails;
