import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { useTags } from '../hooks/useTags';
import { taskAPI } from '../services/api';
import { Task } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select } from './ui/select';
import { Textarea } from './ui/textarea';

interface TaskFormValues {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  due_date: string;
  tags: string[];
}

const taskSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  description: Yup.string()
    .max(1000, 'Description must be less than 1000 characters'),
  priority: Yup.string()
    .oneOf(['low', 'medium', 'high'], 'Invalid priority')
    .required('Priority is required'),
  status: Yup.string()
    .oneOf(['pending', 'in_progress', 'completed'], 'Invalid status')
    .required('Status is required'),
  due_date: Yup.date()
    .min(new Date(), 'Due date must be in the future')
    .nullable(),
  tags: Yup.array().of(Yup.string())
});

const TaskForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { tags } = useTags();
  const [loading, setLoading] = useState(false);
  const [taskData, setTaskData] = useState<Task | null>(null);
  const [loadingTask, setLoadingTask] = useState(isEdit);
  
  // Load existing task data for editing
  useEffect(() => {
    if (isEdit && id) {
      const loadTask = async () => {
        try {
          setLoadingTask(true);
          const task = await taskAPI.getTask(parseInt(id));
          setTaskData(task);
        } catch (error) {
          console.error('Error loading task:', error);
          navigate('/tasks');
        } finally {
          setLoadingTask(false);
        }
      };
      
      loadTask();
    }
  }, [id, isEdit, navigate]);
  
  const initialValues: TaskFormValues = {
    title: taskData?.title || '',
    description: taskData?.description || '',
    priority: taskData?.priority || 'medium',
    status: taskData?.status || 'pending',
    due_date: taskData?.due_date ? taskData.due_date.split('T')[0] : '',
    tags: taskData?.tags?.map(tag => tag.id.toString()) || []
  };

  const handleSubmit = async (values: TaskFormValues, { setSubmitting, setStatus }: any) => {
    try {
      setStatus(null);
      setLoading(true);
      
      const taskData = {
        title: values.title,
        description: values.description,
        status: values.status,
        priority: values.priority,
        due_date: values.due_date || undefined,
        tag_ids: values.tags.map(tagId => parseInt(tagId))
      };

      if (isEdit) {
        await taskAPI.updateTask(parseInt(id!), taskData);
      } else {
        await taskAPI.createTask(taskData);
      }
      
      navigate('/tasks');
    } catch (err: any) {
      setStatus(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  // Show loading spinner while loading task data for editing
  if (loadingTask) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {isEdit ? 'Edit Task' : 'Create New Task'}
          </h1>
          <Button variant="outline" asChild>
            <Link to="/tasks">
              Back to Tasks
            </Link>
          </Button>
        </div>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>
              {isEdit ? 'Update Task Details' : 'Task Information'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={taskSchema}
              onSubmit={handleSubmit}
              enableReinitialize
            >
              {({ isSubmitting, status, values, setFieldValue }) => (
                <Form className="space-y-6">
                  {status && (
                    <Alert variant="destructive">
                      <AlertDescription>{status}</AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Label htmlFor="title">Title *</Label>
                      <Field name="title">
                        {({ field, meta }: any) => (
                          <div>
                            <Input
                              {...field}
                              id="title"
                              placeholder="Enter task title"
                              className={`transition-all duration-200 ${
                                meta.touched && meta.error 
                                  ? 'border-destructive focus:border-destructive focus:ring-destructive/20' 
                                  : 'border-input focus:border-primary focus:ring-primary/20'
                              }`}
                            />
                            <ErrorMessage name="title" component="div" className="text-destructive text-sm mt-1" />
                          </div>
                        )}
                      </Field>
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="description">Description</Label>
                      <Field name="description">
                        {({ field, meta }: any) => (
                          <div>
                            <Textarea
                              {...field}
                              id="description"
                              placeholder="Enter task description"
                              rows={4}
                              className={`transition-all duration-200 ${
                                meta.touched && meta.error 
                                  ? 'border-destructive focus:border-destructive focus:ring-destructive/20' 
                                  : 'border-input focus:border-primary focus:ring-primary/20'
                              }`}
                            />
                            <ErrorMessage name="description" component="div" className="text-destructive text-sm mt-1" />
                          </div>
                        )}
                      </Field>
                    </div>

                  <div>
                    <Label htmlFor="priority">Priority *</Label>
                    <Field name="priority">
                      {({ field, meta }: any) => (
                        <div>
                          <Select
                            {...field}
                            id="priority"
                            className={`transition-all duration-200 bg-background text-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                          </Select>
                          <ErrorMessage name="priority" component="div" className="text-destructive text-sm mt-1" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div>
                    <Label htmlFor="status">Status *</Label>
                    <Field name="status">
                      {({ field, meta }: any) => (
                        <div>
                          <Select
                            {...field}
                            id="status"
                            className={`transition-all duration-200 bg-background text-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </Select>
                          <ErrorMessage name="status" component="div" className="text-destructive text-sm mt-1" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div>
                    <Label htmlFor="due_date">Due Date</Label>
                    <Field name="due_date">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="due_date"
                            type="date"
                            className={`transition-all duration-200 bg-background text-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="due_date" component="div" className="text-destructive text-sm mt-1" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags</Label>
                    <Field name="tags">
                      {({ field, meta }: any) => (
                        <div>
                          <Select
                            multiple
                            value={values.tags}
                            onChange={(e) => {
                              const selectedOptions = Array.from(e.target.selectedOptions, (option: any) => option.value);
                              setFieldValue('tags', selectedOptions);
                            }}
                            className={`transition-all duration-200 bg-background text-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          >
                            {tags.map((tag: any) => (
                              <option key={tag.id} value={tag.id.toString()}>
                                {tag.name}
                              </option>
                            ))}
                          </Select>
                          <ErrorMessage name="tags" component="div" className="text-destructive text-sm mt-1" />
                          <p className="text-sm text-muted-foreground mt-1">Hold Ctrl/Cmd to select multiple tags</p>
                        </div>
                      )}
                    </Field>
                  </div>
                </div>

                <div className="flex justify-end space-x-4 pt-6">
                  <Button type="button" variant="outline" asChild>
                    <Link to="/tasks">Cancel</Link>
                  </Button>
                  <Button type="submit" disabled={isSubmitting || loading}>
                    {isSubmitting || loading ? 'Saving...' : (isEdit ? 'Update Task' : 'Create Task')}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default TaskForm;
