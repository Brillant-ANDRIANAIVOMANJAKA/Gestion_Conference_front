import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../components/UserProvider';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(UserContext);

  if (!user || !user.token) {
    console.error("User is not authenticated. Redirecting to login.");
    return <Navigate to="/login" replace />;
  }

  return children; 
};

export default ProtectedRoute;
