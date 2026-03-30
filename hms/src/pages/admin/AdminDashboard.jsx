import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import DashboardCard from '../../components/common/DashboardCard';
import AppointmentCard from '../../components/common/AppointmentCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getAdminDashboard, getAllAppointments } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, apptRes] = await Promise.all([
          getAdminDashboard(),
          getAllAppointments({ limit: 4 }),
        ]);
        setStats(dashRes.data.data);
        setRecent(apptRes.data.data.appointments || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner size="lg" text="Loading dashboard..." />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500 mt-1">Hospital management overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <DashboardCard title="Total Doctors" value={stats?.totalDoctors || 0} icon="👨‍⚕️" color="blue" />
        <DashboardCard title="Total Patients" value={stats?.totalPatients || 0} icon="👥" color="emerald" />
        <DashboardCard title="Today's Appointments" value={stats?.todayAppointments || 0} icon="📅" color="amber" />
        <DashboardCard title="Total Revenue" value={'₹' + ((stats?.totalRevenue || 0) / 1000).toFixed(0) + 'K'} icon="💰" color="purple" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold font-display text-slate-800">Recent Appointments</h2>
            <Link to="/admin/appointments" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <div className="card text-center py-10"><p className="text-slate-400">No appointments yet</p></div>
          ) : (
            <div className="space-y-4">
              {recent.map(a => <AppointmentCard key={a._id} appointment={{ ...a, id: a._id, doctorName: a.doctorId?.userId?.name, patientName: a.patientId?.name, specialty: a.doctorId?.specialization }} showPatient={true} />)}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: 'Add Doctor', icon: '➕', to: '/admin/add-doctor', color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
              { label: 'Manage Doctors', icon: '👨‍⚕️', to: '/admin/doctors', color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' },
              { label: 'All Appointments', icon: '📅', to: '/admin/appointments', color: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
              { label: 'Users Management', icon: '👥', to: '/admin/users', color: 'bg-purple-50 hover:bg-purple-100 text-purple-700' },
            ].map(a => (
              <Link key={a.label} to={a.to} className={`flex items-center gap-3 p-4 rounded-xl font-medium text-sm transition-colors ${a.color}`}>
                <span className="text-xl">{a.icon}</span>{a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
