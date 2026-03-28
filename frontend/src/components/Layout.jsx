import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Home, Users, GraduationCap, Menu, X, PlusCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: '-100%', opacity: 0 }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-transparent">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-72 m-6 glass-card overflow-hidden">
        <SidebarContent user={user} logout={logout} />
      </aside>

      {/* Sidebar for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside 
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-y-0 left-0 z-50 w-72 m-4 glass-card md:hidden flex flex-col"
          >
            <SidebarContent user={user} logout={logout} setIsOpen={setIsOpen} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        <header className="flex md:hidden items-center justify-between mb-8">
           <h2 className="text-2xl font-extrabold text-gradient">TeacherHub</h2>
           <button 
             onClick={() => setIsOpen(!isOpen)}
             className="p-2 rounded-xl bg-white/10"
           >
             {isOpen ? <X /> : <Menu />}
           </button>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

const SidebarContent = ({ user, logout, setIsOpen }) => (
  <>
    <div className="p-8">
      <h2 className="text-3xl font-extrabold text-gradient">TeacherHub</h2>
      <p className="text-xs text-muted mt-1 font-medium tracking-wider uppercase">Management System</p>
    </div>
    
    <nav className="flex-1 px-4 space-y-3">
      <NavItem to="/" icon={<Home size={22} />} label="Dashboard" onClick={() => setIsOpen?.(false)} />
      <NavItem to="/users" icon={<Users size={22} />} label="All Accounts" onClick={() => setIsOpen?.(false)} />
      <div className="h-px bg-glass-border/30 mx-4 my-2" />
      <NavItem to="/teachers" icon={<GraduationCap size={22} />} label="Teachers Directory" onClick={() => setIsOpen?.(false)} />
      <NavItem to="/register-teacher" icon={<PlusCircle size={22} />} label="Register Teacher" onClick={() => setIsOpen?.(false)} />
    </nav>

    <div className="p-6 mt-auto border-t border-glass-border/30 bg-white/5">
      <div className="flex items-center gap-4 mb-6 p-2 rounded-2xl bg-white/5">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-xl shadow-lg">
          {user?.first_name?.[0].toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold truncate text-sm">{user?.first_name} {user?.last_name}</p>
          <p className="text-xs text-muted truncate">{user?.email}</p>
        </div>
      </div>
      <button 
        onClick={logout} 
        className="flex items-center justify-center gap-3 w-full py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-all font-semibold border border-red-500/10"
      >
        <LogOut size={18} /> Logout
      </button>
    </div>
  </>
);

const NavItem = ({ to, icon, label, onClick }) => (
  <NavLink 
    to={to} 
    onClick={onClick}
    className={({ isActive }) => `flex items-center gap-4 px-5 py-4 rounded-2xl nav-link ${isActive ? 'active' : ''}`}
  >
    {icon}
    <span className="font-semibold">{label}</span>
  </NavLink>
);
