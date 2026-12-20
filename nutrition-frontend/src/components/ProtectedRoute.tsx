import type { JSX } from 'react/jsx-runtime';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import GtaLoading from './GtaLoading';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { token, loading } = useAuth();

  if (loading) {
    return <GtaLoading show text="CHECKING CREDENTIALS" />;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;