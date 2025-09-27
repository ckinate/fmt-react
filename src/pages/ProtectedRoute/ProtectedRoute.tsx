import { useSelector } from "react-redux";
import type { UserRole } from "../../types/auth";
import type { RootState } from "../../store";
import { Navigate, useLocation } from "react-router-dom";



interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: UserRole[];
}

const ProtectedRoute = ({ 
  children, 
  requiredRoles = [] 
}: ProtectedRouteProps) => {

  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
    }
    
      if (requiredRoles.length > 0 && user && !requiredRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on user role
    const dashboardPath = getDashboardPath(user.role);
    return <Navigate to={dashboardPath} replace />;
    }
    
      // Check role access
  if ( requiredRoles && requiredRoles.length > 0) {
    if (!user?.role || !requiredRoles.includes(user.role)) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">🚫</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600">You don't have the required role to access this page.</p>
          </div>
        </div>
      );
    }
  }
  
  return <>{children}</>;
 
}

const getDashboardPath = (role: UserRole): string => {
  switch (role) {
    case 'admin':
      return '/dashboard/admin';
    case 'professional':
      return '/dashboard/professional';
    case 'researcher':
      return '/dashboard/researcher';
    default:
      return '/';
  }
};

export default ProtectedRoute