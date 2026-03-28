import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/login', { email, password });
      login(response.data.user, response.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="glass-card w-full max-w-md p-10 md:p-12 relative"
      >
        {/* Decorative blur elements for depth */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />

        <div className="text-center mb-10 relative z-10">
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="w-20 h-20 bg-gradient-to-tr from-primary to-accent rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl animate-float"
          >
            <LogIn className="text-white" size={32} />
          </motion.div>
          <h1 className="text-4xl font-black text-gradient mb-3">TeacherHub</h1>
          <p className="text-muted font-semibold tracking-tight">Sign in to manage your directory</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-sm font-bold ml-1 text-muted uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
              <input 
                type="email" 
                placeholder="name@university.edu" 
                className="input-field pl-12" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold ml-1 text-muted uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="input-field pl-12" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl text-center text-sm font-bold"
            >
              {error}
            </motion.div>
          )}

          <button type="submit" className="btn-primary w-full h-14 mt-4 text-lg font-bold" disabled={loading}>
            {loading ? 'Authenticating...' : <span className="flex items-center gap-2">Sign In <ArrowRight size={20} /></span>}
          </button>
        </form>

        <div className="mt-10 text-center text-muted relative z-10 font-medium">
          Don't have an account? <Link to="/register" className="text-primary hover:underline font-bold decoration-2 underline-offset-4">Create one for free</Link>
        </div>
      </motion.div>
    </div>
  );
};
