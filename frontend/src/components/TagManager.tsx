import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useState } from 'react';
import * as Yup from 'yup';
import { useTags } from '../hooks/useTags';
import { tagAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface TagFormValues {
  name: string;
  color: string;
}

const tagSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Name is required'),
  color: Yup.string()
    .matches(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color')
    .required('Color is required')
});

const TagManager = () => {
  const { tags, loading, refetch } = useTags();
  const [creating, setCreating] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);

  const initialValues: TagFormValues = {
    name: '',
    color: '#3b82f6'
  };

  const handleSubmit = async (values: TagFormValues, { setSubmitting, setStatus, resetForm }: any) => {
    try {
      setStatus(null);
      setCreating(true);
      
      await tagAPI.createTag({
        name: values.name,
        color: values.color
      });
      
      resetForm();
      refetch();
    } catch (err: any) {
      setStatus(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setSubmitting(false);
      setCreating(false);
    }
  };

  const handleDelete = async (tagId: number) => {
    if (!window.confirm('Are you sure you want to delete this tag?')) {
      return;
    }

    try {
      setDeleteLoading(tagId);
      await tagAPI.deleteTag(tagId);
      refetch();
    } catch (err: any) {
      console.error('Error deleting tag:', err);
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Tag Manager</h1>
          <p className="mt-2 text-sm text-muted-foreground">Create and manage tags for organizing your tasks</p>
        </div>

        {/* Create Tag Form */}
        <Card className='bg-card'>
          <CardHeader>
            <CardTitle>Create New Tag</CardTitle>
          </CardHeader>
          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={tagSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status, values }) => (
                <Form className="space-y-4">
                  {status && (
                    <Alert variant="destructive">
                      <AlertDescription>{status}</AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Tag Name *</Label>
                      <Field name="name">
                        {({ field, meta }: any) => (
                          <div>
                            <Input
                              {...field}
                              id="name"
                              placeholder="Enter tag name"
                              className={`transition-all duration-200 ${
                                meta.touched && meta.error 
                                  ? 'border-destructive focus:border-destructive focus:ring-destructive/20' 
                                  : 'border-input focus:border-primary focus:ring-primary/20'
                              }`}
                            />
                            <ErrorMessage name="name" component="div" className="text-destructive text-sm mt-1" />
                          </div>
                        )}
                      </Field>
                    </div>

                    <div>
                      <Label htmlFor="color" className="text-gray-700 dark:text-gray-300">Color *</Label>
                      <Field name="color">
                        {({ field, meta }: any) => (
                          <div className="flex items-center space-x-2">
                            <Input
                              {...field}
                              type="color"
                              id="color"
                              className={`w-20 h-10 transition-all duration-200 ${
                                meta.touched && meta.error 
                                  ? 'border-red-300 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-red-500/20' 
                                  : 'border-gray-300 dark:border-gray-700 focus:border-gray-500 dark:focus:border-gray-400 focus:ring-gray-500/20'
                              }`}
                            />
                            <Input
                              {...field}
                              placeholder="#3b82f6"
                              className={`flex-1 transition-all duration-200 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-500 ${
                                meta.touched && meta.error 
                                  ? 'border-red-300 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-red-500/20 bg-red-50 dark:bg-red-950/50' 
                                  : 'border-gray-300 dark:border-gray-700 focus:border-gray-500 dark:focus:border-gray-400 focus:ring-gray-500/20 hover:border-gray-400 dark:hover:border-gray-600'
                              }`}
                            />
                            <ErrorMessage name="color" component="div" className="text-red-600 dark:text-red-400 text-sm mt-1" />
                          </div>
                        )}
                      </Field>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div
                      className="w-6 h-6 rounded-full border border-gray-300 dark:border-gray-700"
                      style={{ backgroundColor: values.color }}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Preview: {values.name || 'Tag Name'}</span>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || creating}
                    className="w-full md:w-auto bg-gray-900 hover:bg-gray-800 dark:bg-gray-50 dark:hover:bg-gray-200 text-white dark:text-gray-900"
                  >
                    {creating ? 'Creating...' : 'Create Tag'}
                  </Button>
                </Form>
              )}
            </Formik>
          </CardContent>
      </Card>

        {/* Tags List */}
        <Card className={`bg-card`}>
          <CardHeader>
            <CardTitle>Existing Tags ({tags.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {tags.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No tags created yet.</p>
                <p className="text-sm text-muted-foreground mt-1">Create your first tag using the form above.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg hover:shadow-sm transition-shadow bg-card"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: tag.color }}
                      />
                      <span className="font-medium text-card-foreground">{tag.name}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(tag.id)}
                      disabled={deleteLoading === tag.id}
                      className="text-destructive hover:text-destructive-foreground hover:bg-destructive/10"
                    >
                      {deleteLoading === tag.id ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                ))}
              </div>
            )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default TagManager;
