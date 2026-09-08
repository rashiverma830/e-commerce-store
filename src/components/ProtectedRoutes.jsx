import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export function PrivateRoute() {
  const { user, loading } = useAuthStore();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-xl font-serif italic animate-pulse">Loading...</div>
    </div>
  );

  return user ? <Outlet /> : <Navigate to="/login" />;
}

export function AdminRoute() {
  const { user, isAdmin, loading } = useAuthStore();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-xl font-serif italic animate-pulse">Loading...</div>
    </div>
  );

  return user && isAdmin ? <Outlet /> : <Navigate to="/" />;
}
