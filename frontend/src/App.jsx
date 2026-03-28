import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import TeachersPage from './pages/TeachersPage';
import UsersPage from './pages/UsersPage';
import TeacherRegisterPage from './pages/TeacherRegisterPage';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return <Layout>{children}</Layout>;
};

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <div className="glass-card p-12 text-center max-w-4xl mx-auto mt-10">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Hello, {user?.first_name}!</h1>
      <p className="text-xl text-muted mt-4">Welcome to the Teacher Management Dashboard.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="p-6 bg-primary/5 rounded-3xl border border-primary/20 hover:scale-105 transition-transform cursor-pointer">
          <h3 className="text-2xl font-bold">120+</h3>
          <p className="text-muted">Total Teachers</p>
        </div>
        <div className="p-6 bg-accent/5 rounded-3xl border border-accent/20 hover:scale-105 transition-transform cursor-pointer">
          <h3 className="text-2xl font-bold">45</h3>
          <p className="text-muted">Universities</p>
        </div>
        <div className="p-6 bg-secondary/5 rounded-3xl border border-secondary/20 hover:scale-105 transition-transform cursor-pointer">
          <h3 className="text-2xl font-bold">12</h3>
          <p className="text-muted">New This Week</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/teachers" element={<ProtectedRoute><TeachersPage /></ProtectedRoute>} />
          <Route path="/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
          <Route path="/register-teacher" element={<ProtectedRoute><TeacherRegisterPage /></ProtectedRoute>} />
          {/* Default Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
