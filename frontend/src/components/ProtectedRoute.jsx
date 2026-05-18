/**
 * ProtectedRoute — wraps routes that require authentication.
 * Redirects to /login if the user is not authenticated.
 */
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from './Loader';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loader size={48} style={{ height: '100vh' }} />;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
