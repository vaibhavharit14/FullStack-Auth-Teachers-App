import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export const RegisterPage = () => {
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/register', formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-vh-100 p-4">
      <div className="glass-card w-full max-w-lg p-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Create Account</h1>
          <p className="text-muted">Join the TeacherHub community</p>
        </div>

        {success ? (
          <div className="text-center space-y-4">
            <CheckCircle className="mx-auto text-green-500" size={64} />
            <h3 className="text-2xl font-bold">Registration Successful!</h3>
            <p className="text-muted">Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4">
              <input 
                placeholder="First Name" 
                className="input-field" 
                onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                required 
              />
              <input 
                placeholder="Last Name" 
                className="input-field" 
                onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                required 
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="email" 
                placeholder="Email address" 
                className="input-field pl-10" 
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="password" 
                placeholder="Password" 
                className="input-field pl-10" 
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required 
              />
            </div>
            <button type="submit" className="btn-primary w-full h-12" disabled={loading}>
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
            {error && <div className="text-red-500 text-center py-2">{error}</div>}
          </form>
        )}

        <div className="mt-8 text-center text-muted">
          Already have an account? <Link to="/login" className="nav-link font-bold">Log in</Link>
        </div>
      </div>
    </div>
  );
};
