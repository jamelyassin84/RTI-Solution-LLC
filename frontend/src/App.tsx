import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import AuditLogs from './components/AuditLogs';
import Navigation from './components/Navigation';
import TagManager from './components/TagManager';
import TaskDetails from './components/TaskDetails';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Routes>
        {/* Auth routes - no navigation */}
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        
        {/* Root redirect */}
        <Route path="/" element={
          isAuthenticated ? <Navigate to="/tasks" replace /> : <Navigate to="/login" replace />
        } />
        
        {/* Protected routes - with navigation */}
        <Route path="/*" element={
          isAuthenticated ? (
            <>
              <Navigation />
              <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <Routes>
                  <Route path="/tasks" element={<TaskList />} />
                  <Route path="/tasks/new" element={<TaskForm />} />
                  <Route path="/tasks/:id/edit" element={<TaskForm />} />
                  <Route path="/tasks/:id" element={<TaskDetails />} />
                  <Route path="/tags" element={<TagManager />} />
                  <Route path="/logs" element={<AuditLogs />} />
                </Routes>
              </main>
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <AuthProvider>
        <Router>
          <AppRoutes />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            className="z-50"
            toastClassName="!bg-card !text-card-foreground !border-border"
          />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
