import React, { useState } from 'react';
import { User, Mail, Lock, Building, GraduationCap, Calendar, UserPlus } from 'lucide-react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const TeacherRegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    university_name: '',
    gender: 'Male',
    year_joined: new Date().getFullYear().toString(),
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/teacher', formData);
      setSuccess('Teacher registered successfully!');
      setTimeout(() => navigate('/teachers'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-black/5 rounded-3xl backdrop-blur-sm min-h-[500px]">
      <div className="text-center mb-8 max-w-md">
        <h1 className="text-3xl font-bold">Add New Teacher</h1>
        <p className="text-muted">Create both user account and teacher profile in one step</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl glass-card p-10">
        <div className="md:col-span-1 space-y-4">
          <h3 className="font-semibold text-primary mb-2">Account Information</h3>
          <div className="relative">
            <Mail className="absolute left-3 top-4 text-muted" size={18} />
            <input name="email" type="email" placeholder="Email" className="input-field pl-10 h-12" required onChange={handleChange} />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-4 text-muted" size={18} />
            <input name="password" type="password" placeholder="Password" className="input-field pl-10 h-12" required onChange={handleChange} />
          </div>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <User className="absolute left-3 top-4 text-muted" size={18} />
              <input name="first_name" type="text" placeholder="First Name" className="input-field pl-10 h-12" required onChange={handleChange} />
            </div>
            <div className="relative flex-1">
              <input name="last_name" type="text" placeholder="Last Name" className="input-field px-4 h-12" required onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="md:col-span-1 space-y-4 border-l border-glass-border/30 pl-0 md:pl-8">
          <h3 className="font-semibold text-accent mb-2">Teacher Details</h3>
          <div className="relative">
            <Building className="absolute left-3 top-4 text-muted" size={18} />
            <input name="university_name" type="text" placeholder="University Name" className="input-field pl-10 h-12" required onChange={handleChange} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
               <GraduationCap className="absolute left-3 top-4 text-muted" size={18} />
               <select name="gender" className="input-field pl-10 h-12 appearance-none" onChange={handleChange}>
                 <option value="Male">Male</option>
                 <option value="Female">Female</option>
                 <option value="Other">Other</option>
               </select>
            </div>
            <div className="relative">
               <Calendar className="absolute left-3 top-4 text-muted" size={18} />
               <input name="year_joined" type="number" placeholder="Year Joined" className="input-field pl-10 h-12" defaultValue={formData.year_joined} required onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="md:col-span-2 mt-4 space-y-4">
           {error && <div className="p-3 bg-red-500/10 text-red-500 rounded-xl text-center">{error}</div>}
           {success && <div className="p-3 bg-green-500/10 text-green-500 rounded-xl text-center">{success}</div>}
           <button type="submit" className="btn-primary w-full h-12 text-lg" disabled={loading}>
             {loading ? 'Processing...' : <><UserPlus size={18} /> Register Teacher</>}
           </button>
        </div>
      </form>
    </div>
  );
};

export default TeacherRegisterPage;
