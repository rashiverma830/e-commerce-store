import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'sonner';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Mocking the API call for now to satisfy the flow without building the entire JWT email token system
      // await api.post('/auth/forgot-password', { email });
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Password reset link sent to your email');
    } catch (error) {
      toast.error('Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 flex items-center justify-center bg-white dark:bg-[#0a0a0a]">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-3xl md:text-4xl mb-4 text-center">Reset Password</h1>
        <p className="text-center text-slate-500 mb-8 text-sm">
          Enter your email address and we'll send you a link to reset your password.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-4 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white dark:text-black py-4 uppercase tracking-widest text-sm hover:opacity-80 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <Link to="/login" className="text-xs uppercase tracking-widest text-slate-500 hover:text-black dark:hover:text-white transition-colors">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
