import { Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute, RoleBasedRoute } from './components/common/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// Public pages
import HomePage from './pages/public/HomePage';
import DoctorsPage from './pages/public/DoctorsPage';
import DoctorDetailPage from './pages/public/DoctorDetailPage';
import { SignInPage, SignUpPage } from './pages/public/AuthPages';
import NotFound from './pages/public/NotFound';

// Patient pages
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import MyPrescriptions from './pages/patient/MyPrescriptions';
import UploadReports from './pages/patient/UploadReports';
import PatientProfile from './pages/patient/PatientProfile';

// Doctor pages
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import AddPrescription from './pages/doctor/AddPrescription';
import DoctorProfile from './pages/doctor/DoctorProfile';
import AvailabilitySlots from './pages/doctor/AvailabilitySlots';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AddDoctor from './pages/admin/AddDoctor';
import ManageDoctors from './pages/admin/ManageDoctors';
import AllAppointments from './pages/admin/AllAppointments';
import UsersManagement from './pages/admin/UsersManagement';

const RoleRedirect = () => {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return null;
  const role = user?.publicMetadata?.role;
  if (role === 'admin') return <Navigate to="/admin" replace />;
  if (role === 'doctor') return <Navigate to="/doctor" replace />;
  return <Navigate to="/patient" replace />;
};

const App = () => (
  <AppProvider>
    <Routes>
      {/* Public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/doctors" element={<DoctorsPage />} />
      <Route path="/doctors/:id" element={<DoctorDetailPage />} />
      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />
      <Route path="/dashboard" element={<ProtectedRoute><RoleRedirect /></ProtectedRoute>} />

      {/* Patient */}
      <Route path="/patient/*" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['patient']}>
            <DashboardLayout>
              <Routes>
                <Route index element={<PatientDashboard />} />
                <Route path="book" element={<BookAppointment />} />
                <Route path="appointments" element={<MyAppointments />} />
                <Route path="prescriptions" element={<MyPrescriptions />} />
                <Route path="reports" element={<UploadReports />} />
                <Route path="profile" element={<PatientProfile />} />
              </Routes>
            </DashboardLayout>
          </RoleBasedRoute>
        </ProtectedRoute>
      } />

      {/* Doctor */}
      <Route path="/doctor/*" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['doctor']}>
            <DashboardLayout>
              <Routes>
                <Route index element={<DoctorDashboard />} />
                <Route path="appointments" element={<DoctorAppointments />} />
                <Route path="prescription" element={<AddPrescription />} />
                <Route path="profile" element={<DoctorProfile />} />
                <Route path="availability" element={<AvailabilitySlots />} />
              </Routes>
            </DashboardLayout>
          </RoleBasedRoute>
        </ProtectedRoute>
      } />

      {/* Admin */}
      <Route path="/admin/*" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <Routes>
                <Route index element={<AdminDashboard />} />
                <Route path="add-doctor" element={<AddDoctor />} />
                <Route path="doctors" element={<ManageDoctors />} />
                <Route path="appointments" element={<AllAppointments />} />
                <Route path="users" element={<UsersManagement />} />
              </Routes>
            </DashboardLayout>
          </RoleBasedRoute>
        </ProtectedRoute>
      } />

      <Route path="*" element={<NotFound />} />
    </Routes>
  </AppProvider>
);

export default App;
