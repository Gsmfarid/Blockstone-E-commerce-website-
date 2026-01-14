
import React, { useState } from 'react';
import { X, Mail, Lock, LogIn, UserPlus } from 'lucide-react';
import { UserRole, User } from '../types';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock logic
    let role: UserRole = 'USER';
    if (email === 'admin@blackstone.com') role = 'ADMIN';
    else if (email === 'manager@blackstone.com') role = 'MANAGER';
    
    // Fixed: Adding missing required properties 'loyaltyPoints' and 'addresses' to satisfy User interface
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0].toUpperCase(),
      email: email,
      role: role,
      loyaltyPoints: 0,
      addresses: []
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="bg-zinc-900 p-8 text-white text-center">
          <h2 className="text-2xl font-bold uppercase tracking-widest mb-2">
            {mode === 'LOGIN' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-zinc-400 text-xs uppercase tracking-widest">Black Stone Fashion</p>
        </div>
        
        <form onSubmit={handleAuth} className="p-8 space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-50 border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" 
                placeholder="email@example.com" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-50 border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" 
                placeholder="••••••••" 
              />
            </div>
          </div>
          
          <button type="submit" className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 mt-4">
            {mode === 'LOGIN' ? <LogIn size={16} /> : <UserPlus size={16} />}
            {mode === 'LOGIN' ? 'Login' : 'Sign Up'}
          </button>
          
          <div className="text-center pt-4">
            <button 
              type="button"
              onClick={() => setMode(mode === 'LOGIN' ? 'SIGNUP' : 'LOGIN')}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900"
            >
              {mode === 'LOGIN' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
            </button>
          </div>
          
          <div className="pt-4 border-t border-zinc-100">
            <p className="text-[9px] text-zinc-400 text-center uppercase tracking-widest">
              Demo: admin@blackstone.com / manager@blackstone.com
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
