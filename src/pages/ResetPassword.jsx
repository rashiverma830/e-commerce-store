import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'sonner';

export function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setLoading(true);
    try {
      // Mocking the API call
      // await api.post('/auth/reset-password', { token, password });
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Password successfully reset');
      navigate('/login');
    } catch (error) {
      toast.error('Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 flex items-center justify-center bg-white dark:bg-[#0a0a0a]">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-3xl md:text-4xl mb-4 text-center">Create New Password</h1>
        <p className="text-center text-slate-500 mb-8 text-sm">
          Please enter your new password below.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password" 
              placeholder="New Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-4 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Confirm New Password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-4 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white dark:text-black py-4 uppercase tracking-widest text-sm hover:opacity-80 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
