import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { toast } from 'sonner';

export function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { register, loading } = useAuthStore();

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success('Account created successfully');
      navigate('/profile');
    } catch (error) {
      toast.error(error.message || 'Failed to create account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-[#121212] p-8 md:p-12 border border-black/10 dark:border-white/10 shadow-2xl">
        <div className="text-center">
          <h2 className="text-4xl font-serif font-black uppercase tracking-tighter mb-2">Join Luxe</h2>
          <p className="text-sm font-sans tracking-widest text-slate-500 uppercase">Create your exclusive account</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSignUp}>
          <div className="space-y-4">
            <div>
              <label className="sr-only">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-black/20 dark:border-white/20 bg-transparent placeholder-slate-500 text-black dark:text-white focus:outline-none focus:ring-0 focus:border-black dark:focus:border-white sm:text-sm transition-colors hover-target"
                placeholder="Full Name"
              />
            </div>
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
                placeholder="Password (min. 6 characters)"
                minLength={6}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-xs font-bold tracking-[0.2em] uppercase text-white dark:text-black bg-black dark:bg-white hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-opacity hover-target disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </div>
        </form>
        
        <div className="text-center mt-6 border-t border-black/10 dark:border-white/10 pt-6">
          <p className="text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-black dark:text-white hover:text-slate-500 hover-target transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
