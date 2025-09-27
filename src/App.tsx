import { Routes, Route, Link, Navigate } from 'react-router-dom';




import LayoutWithoutAuth from './pages/LayoutWithoutAuth/LayoutWithoutAuth';
import Explore from './pages/Explore/Explore';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Home from './pages/Home';
import LoginPage from './pages/Login';
import SignUpPage from './pages/Signup';
import TouristSiteDetail from './pages/Explore/TouristSiteDetail';
import ProfessionalDetail from './pages/Explore/ProfessionalDetail';
import DetailPage from './pages/Explore/DetailPage';
import ForgetPassword from './pages/Login/ForgetPassword';
import EmailVerification from './pages/Login/EmailVerification';
import ResetPasswordForm from './pages/Login/ResetPasswordForm';
import ProtectedRoute from './pages/ProtectedRoute/ProtectedRoute';
import Layout from './pages/LayoutWithAuth/Layout';
import DashboardRouter from './pages/AdminPage/AdminDashboard/DashboardRouter';

import AdminDashboard from './pages/AdminPage/AdminDashboard/AdminDashboard';
import ProfessionalDashboard from './pages/ProfessionalPage/ProfessionalDashboard';
import ResearcherDashboard from './pages/ResearcherPage/ResearcherDashboard';
import Users from './pages/AdminPage/UserManagement/Users';
import Forms from './pages/Forms/Forms';


export default function App() {
  return (
  <div className="App">
        <Routes>
          <Route path="/" element={
            <LayoutWithoutAuth>
              <Home />
            </LayoutWithoutAuth>
          } />
          <Route path="/explore" element={
            <LayoutWithoutAuth>
              <Explore />
            </LayoutWithoutAuth>
          } />
          
            <Route path="/tourist-site/:id" element={
            <LayoutWithoutAuth>
              <TouristSiteDetail />
            </LayoutWithoutAuth>
          } />
        
             <Route path="/professional/:id" element={
            <LayoutWithoutAuth>
              <ProfessionalDetail />
            </LayoutWithoutAuth>
          } />
            <Route path="/details/:id" element={
            <LayoutWithoutAuth>
              <DetailPage />
            </LayoutWithoutAuth>
          } />
          <Route path="/about" element={
            <LayoutWithoutAuth>
              <About />
            </LayoutWithoutAuth>
          } />
          <Route path="/contact" element={
            <LayoutWithoutAuth>
              <Contact/>
            </LayoutWithoutAuth>
          } />
          <Route path="/login" element={
            <LayoutWithoutAuth>
              <LoginPage />
            </LayoutWithoutAuth>
          } />
          <Route path="/signup" element={
            <LayoutWithoutAuth>
              <SignUpPage />
            </LayoutWithoutAuth>
          } />
          <Route path="/forgetPassword" element={
            <LayoutWithoutAuth>
              <ForgetPassword />
            </LayoutWithoutAuth>
          } />
           <Route path="/emailVerification" element={
            <LayoutWithoutAuth>
              <EmailVerification />
            </LayoutWithoutAuth>
          } />
            <Route path="/reset-password" element={
            <LayoutWithoutAuth>
              <ResetPasswordForm />
            </LayoutWithoutAuth>
          } />
        
          
            {/* Protected Routes with Role-Based Dashboards */}
              <Route
                path="/dashboard/*"
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                {/* Root dashboard redirect to role-specific dashboard */}
                <Route index element={<DashboardRouter />} />
                
                {/* Role-specific dashboard routes */}
                <Route path="admin" element={
                  <ProtectedRoute requiredRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="professional" element={
                  <ProtectedRoute requiredRoles={['professional']}>
                    <ProfessionalDashboard />
                  </ProtectedRoute>
                } />
                <Route path="researcher" element={
                  <ProtectedRoute requiredRoles={['researcher']}>
                    <ResearcherDashboard />
                  </ProtectedRoute>
                } />

                {/* Admin Routes */}
                <Route path="users" element={
                  <ProtectedRoute requiredRoles={['admin']}>
                    <Users />
                  </ProtectedRoute>
                } />
               
                <Route path="forms" element={
                  <ProtectedRoute requiredRoles={['admin']}>
                    <Forms />
                  </ProtectedRoute>
                  } />
          

                {/* <Route path="user-roles" element={
                  <ProtectedRoute roles={['admin']}>
                    <UserRoles />
                  </ProtectedRoute>
                } /> */}
               
             

                {/* Professional Routes */}
                {/* <Route path="submit-data" element={
                  <ProtectedRoute roles={['professional']}>
                    <SubmitData />
                  </ProtectedRoute>
                } />
                <Route path="professional/submissions" element={
                  <ProtectedRoute roles={['professional']}>
                    <ProfessionalSubmissions />
                  </ProtectedRoute>
                } /> */}
                

                {/* Researcher Routes */}
                {/* <Route path="researcher/datasets" element={
                  <ProtectedRoute roles={['researcher']}>
                    <AvailableDatasets />
                  </ProtectedRoute>
                } />
                <Route path="researcher/clinical-trials" element={
                  <ProtectedRoute roles={['researcher']}>
                    <ClinicalTrials />
                  </ProtectedRoute>
                } /> */}
               

                {/* Shared Routes */}
                {/* <Route path="data-insights" element={
                  <ProtectedRoute roles={['admin', 'professional']}>
                    <DataInsights />
                  </ProtectedRoute>
                } /> */}
             
              </Route>
              
              {/* Fallback Route - redirect unauthenticated users to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
        
         
        
        </Routes>
      </div>
  );
}
