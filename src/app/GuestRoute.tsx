import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth.ts';
import { Loader } from '@/components/ui/Loader.tsx';

/**
 * Only for logged-out users (login / register).
 * As soon as a user is signed in, send them to the page ProtectedRoute
 * redirected them from, or home.
 */
export function GuestRoute() {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/';

  if (isLoading) return <Loader />;
  if (user) return <Navigate to={from} replace />;

  return <Outlet />;
}
