import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <main className='container'><p>Loading...</p></main>;
  }
  if (!user) {
    return <Navigate to='/login' replace />;
  }
  if (role && user.role !== role) {
    return <main className='container'><p className='error'>Access denied</p></main>;
  }
  return children;
}
