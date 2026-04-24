import { Navigate, Outlet } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useAppContext();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
