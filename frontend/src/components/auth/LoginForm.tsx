import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useAuth } from '../../contexts/AuthContext';
import { authAPI } from '../../services/api';
import { Alert, AlertDescription } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface LoginFormValues {
  username: string;
  password: string;
}

const loginSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
});

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [demoError, setDemoError] = useState<string | null>(null);

  const initialValues: LoginFormValues = {
    username: '',
    password: ''
  };

  const handleSubmit = async (values: LoginFormValues, { setSubmitting, setStatus }: any) => {
    try {
      setStatus(null);
      setLoading(true);
      
      console.log('Submitting login:', values);
      const response = await authAPI.login(values);
      console.log('Login response:', response);
      
      // Handle the actual response format: { token: string, user: User }
      if (response && response.token && response.user) {
        // Use auth context to login
        login(response.token, response.user);
        
        // Show success message
        console.log('Login successful, redirecting...');
        
        // Redirect to tasks page
        navigate('/tasks');
      } else {
        throw new Error('Invalid response: missing token or user data');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed. Please try again.';
      setStatus(errorMessage);
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center mb-6">
            <svg className="h-8 w-8 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome Back
          </h2>
          <p className="text-muted-foreground mb-8">
            Sign in to manage your tasks efficiently
          </p>
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-primary hover:text-primary/80 transition-colors">
              Create one here
            </Link>
          </p>
        </div>

        <Card className="shadow-xl border-border bg-card">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-semibold text-card-foreground">Sign In</CardTitle>
          </CardHeader>
          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={loginSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form className="space-y-6">
                  {status && (
                    <Alert variant="destructive" className="border-destructive/20 bg-destructive/10">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <AlertDescription>{status}</AlertDescription>
                    </Alert>
                  )}

                  {demoError && (
                    <Alert variant="destructive" className="border-destructive/20 bg-destructive/10">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <AlertDescription>{demoError}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-sm font-medium text-foreground">
                      Username <span className="text-destructive">*</span>
                    </Label>
                    <Field name="username">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            className={`transition-all duration-200 bg-background border-input ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20' 
                                : 'focus:border-ring focus:ring-ring/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="username" component="div" className="text-destructive text-sm mt-1" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-foreground">
                      Password <span className="text-destructive">*</span>
                    </Label>
                    <Field name="password">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            className={`transition-all duration-200 bg-background border-input ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20' 
                                : 'focus:border-ring focus:ring-ring/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="password" component="div" className="text-destructive text-sm mt-1" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-primary focus:ring-primary/20 border-input rounded transition-colors bg-background"
                      />
                      <label htmlFor="remember-me" className="ml-2 block text-sm text-foreground">
                        Remember me
                      </label>
                    </div>

                    <div className="text-sm">
                      <Link to="/forgot-password" className="font-semibold text-primary hover:text-primary/80 transition-colors">
                        Forgot password?
                      </Link>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting || loading}
                    className="w-full bg-primary hover:bg-primary/90 focus:ring-primary/20 text-primary-foreground font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:scale-[1.02] disabled:transform-none disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {isSubmitting || loading ? (
                      <div className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary-foreground" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Signing in...
                      </div>
                    ) : (
                      'Sign In'
                    )}
                  </Button>

                  {/* Demo Login Section */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-card text-muted-foreground">For Demo & Testing</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      type="button"
                      onClick={async () => {
                        // Auto-fill and submit demo admin credentials
                        try {
                          setLoading(true);
                          setDemoError(null);
                          const response = await authAPI.login({ username: 'admin', password: 'admin123' });
                          
                          if (response && response.token && response.user) {
                            login(response.token, response.user);
                            navigate('/tasks');
                          } else {
                            throw new Error('Invalid response: missing token or user data');
                          }
                        } catch (err: any) {
                          const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Demo admin login failed. Please try again.';
                          setDemoError(errorMessage);
                          console.error('Demo admin login error:', err);
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading}
                      className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 font-medium py-2 px-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Logging in...' : 'Demo Admin'}
                    </Button>
                    <Button
                      type="button"
                      onClick={async () => {
                        // Auto-fill and submit demo user credentials
                        try {
                          setLoading(true);
                          setDemoError(null);
                          const response = await authAPI.login({ username: 'user', password: 'user123' });
                          
                          if (response && response.token && response.user) {
                            login(response.token, response.user);
                            navigate('/tasks');
                          } else {
                            throw new Error('Invalid response: missing token or user data');
                          }
                        } catch (err: any) {
                          const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Demo user login failed. Please try again.';
                          setDemoError(errorMessage);
                          console.error('Demo user login error:', err);
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading}
                      className="bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30 font-medium py-2 px-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Logging in...' : 'Demo User'}
                    </Button>
                    <Button
                      type="button"
                      onClick={async () => {
                        // Auto-fill and submit demo credentials
                        try {
                          setLoading(true);
                          setDemoError(null);
                          const response = await authAPI.login({ username: 'demo', password: 'demo123' });
                          
                          if (response && response.token && response.user) {
                            login(response.token, response.user);
                            navigate('/tasks');
                          } else {
                            throw new Error('Invalid response: missing token or user data');
                          }
                        } catch (err: any) {
                          const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Demo login failed. Please try again.';
                          setDemoError(errorMessage);
                          console.error('Demo login error:', err);
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading}
                      className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 font-medium py-2 px-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Logging in...' : 'Demo'}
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

export default LoginForm;
