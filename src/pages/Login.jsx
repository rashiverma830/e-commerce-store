import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { toast } from 'sonner';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Successfully logged in');
      navigate('/profile');
    } catch (error) {
      toast.error(error.message || 'Failed to login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-[#121212] p-8 md:p-12 border border-black/10 dark:border-white/10 shadow-2xl">
        <div className="text-center">
          <h2 className="text-4xl font-serif font-black uppercase tracking-tighter mb-2">Welcome Back</h2>
          <p className="text-sm font-sans tracking-widest text-slate-500 uppercase">Sign in to your account</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="sr-only">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-black/20 dark:border-white/20 bg-transparent placeholder-slate-500 text-black dark:text-white focus:outline-none focus:ring-0 focus:border-black dark:focus:border-white sm:text-sm transition-colors hover-target"
                placeholder="Email address"
              />
            </div>
            <div>
              <label className="sr-only">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-black/20 dark:border-white/20 bg-transparent placeholder-slate-500 text-black dark:text-white focus:outline-none focus:ring-0 focus:border-black dark:focus:border-white sm:text-sm transition-colors hover-target"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <Link to="/forgot-password" className="font-bold text-black dark:text-white hover:text-slate-500 hover-target transition-colors">
                Forgot your password?
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-xs font-bold tracking-[0.2em] uppercase text-white dark:text-black bg-black dark:bg-white hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-opacity hover-target disabled:opacity-50"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </div>
        </form>
        
        <div className="text-center mt-6 border-t border-black/10 dark:border-white/10 pt-6">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-black dark:text-white hover:text-slate-500 hover-target transition-colors">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
