import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { authAPI } from '../../services/api';
import { Alert, AlertDescription } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface RegisterFormValues {
  name: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const registerSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Name is required'),
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be less than 30 characters')
    .required('Username is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required')
});

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const initialValues: RegisterFormValues = {
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  const handleSubmit = async (values: RegisterFormValues, { setSubmitting, setStatus }: any) => {
    try {
      setStatus(null);
      setLoading(true);
      
      // Remove confirmPassword from the submission data
      const { confirmPassword, ...submitData } = values;
      
      const response = await authAPI.register(submitData);
      
      // Store token in localStorage
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Redirect to tasks page
      navigate('/tasks');
    } catch (err: any) {
      setStatus(err.response?.data?.message || err.message || 'Registration failed');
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Create Account
          </h2>
          <p className="text-muted-foreground mb-8">
            Join us to manage your tasks efficiently
          </p>
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary hover:text-primary/80 transition-colors">
              Sign in here
            </Link>
          </p>
        </div>

        <Card className="shadow-xl border-border bg-card">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-semibold text-card-foreground">Register</CardTitle>
          </CardHeader>
          <CardContent>
            <Formik
              initialValues={initialValues}
              validationSchema={registerSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form className="space-y-4">
                  {status && (
                    <Alert variant="destructive" className="border-destructive/20 bg-destructive/10">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <AlertDescription className="font-medium">{status}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Field name="name">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            className={`transition-all duration-200 bg-background text-foreground placeholder:text-muted-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="name" component="div" className="text-destructive text-sm mt-1 font-medium" />
                        </div>
                      )}
                    </Field>
                  </div>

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
                            placeholder="Choose a username"
                            className={`transition-all duration-200 bg-background text-foreground placeholder:text-muted-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="username" component="div" className="text-destructive text-sm mt-1 font-medium" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Field name="email">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            className={`transition-all duration-200 bg-background text-foreground placeholder:text-muted-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="email" component="div" className="text-destructive text-sm mt-1 font-medium" />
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
                            placeholder="Create a secure password"
                            className={`transition-all duration-200 bg-background text-foreground placeholder:text-muted-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="password" component="div" className="text-destructive text-sm mt-1 font-medium" />
                        </div>
                      )}
                    </Field>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                      Confirm Password <span className="text-destructive">*</span>
                    </Label>
                    <Field name="confirmPassword">
                      {({ field, meta }: any) => (
                        <div>
                          <Input
                            {...field}
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            className={`transition-all duration-200 bg-background text-foreground placeholder:text-muted-foreground ${
                              meta.touched && meta.error 
                                ? 'border-destructive focus:border-destructive focus:ring-destructive/20 bg-destructive/5' 
                                : 'border-border focus:border-primary focus:ring-primary/20 hover:border-muted-foreground'
                            }`}
                          />
                          <ErrorMessage name="confirmPassword" component="div" className="text-destructive text-sm mt-1 font-medium" />
                        </div>
                      )}
                    </Field>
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
                        Creating account...
                      </div>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterForm;
