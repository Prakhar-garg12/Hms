import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const adminNav = [
  { label: 'Dashboard', path: '/admin', icon: '📊', end: true },
  { label: 'Add Doctor', path: '/admin/add-doctor', icon: '➕' },
  { label: 'Manage Doctors', path: '/admin/doctors', icon: '👨‍⚕️' },
  { label: 'All Appointments', path: '/admin/appointments', icon: '📅' },
  { label: 'Users', path: '/admin/users', icon: '👥' },
];
const doctorNav = [
  { label: 'Dashboard', path: '/doctor', icon: '📊', end: true },
  { label: 'Appointments', path: '/doctor/appointments', icon: '📅' },
  { label: 'Add Prescription', path: '/doctor/prescription', icon: '💊' },
  { label: 'Availability', path: '/doctor/availability', icon: '🕐' },
  { label: 'Profile', path: '/doctor/profile', icon: '👤' },
];
const patientNav = [
  { label: 'Dashboard', path: '/patient', icon: '📊', end: true },
  { label: 'Book Appointment', path: '/patient/book', icon: '🏥' },
  { label: 'My Appointments', path: '/patient/appointments', icon: '📅' },
  { label: 'Prescriptions', path: '/patient/prescriptions', icon: '💊' },
  { label: 'Upload Reports', path: '/patient/reports', icon: '📁' },
  { label: 'Profile', path: '/patient/profile', icon: '👤' },
];

const navMap = { admin: adminNav, doctor: doctorNav, patient: patientNav };

const Sidebar = () => {
  const { role, sidebarOpen } = useApp();
  const navItems = navMap[role] || [];

  return (
    <aside className={`bg-white border-r border-slate-100 h-screen sticky top-0 transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-16'} overflow-hidden`}>
      <div className="flex-1 py-4 px-2 space-y-1 overflow-y-auto mt-14">
        {navItems.map(item => (
          <NavLink key={item.path} to={item.path} end={item.end}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${isActive ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'}`}>
            <span className="text-base flex-shrink-0">{item.icon}</span>
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </div>
      {sidebarOpen && (
        <div className="p-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 text-center">MediCare HMS v1.0</p>
        </div>
      )}
    </aside>
  );
};
export default Sidebar;
