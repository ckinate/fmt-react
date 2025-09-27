import { useSelector } from "react-redux";
import type { RootState } from "../../../store";
import { Navigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import ProfessionalDashboard from "../../ProfessionalPage/ProfessionalDashboard";
import ResearcherDashboard from "../../ResearcherPage/ResearcherDashboard";



const DashboardRouter = () => {

     const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }
    // Render dashboard based on user role
  switch (user.role) {
    case 'admin':
      return <Navigate to="/dashboard/admin" replace />;
    case 'professional':
      return <Navigate to="/dashboard/professional" replace />;
    case 'researcher':
      return <Navigate to="/dashboard/researcher" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}

export default DashboardRouter