import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import DashboardCard from '../../components/common/DashboardCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDoctorDashboard } from '../../services/api';

const DoctorDashboard = () => {
  const { user } = useUser();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getDoctorDashboard();
        setData(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading) return <LoadingSpinner size="lg" text="Loading dashboard..." />;

  const stats = data?.stats || {};
  const recent = data?.recentAppointments || [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-slate-900">Good Morning, Dr. {user?.firstName || ''} 👋</h1>
        <p className="text-slate-500 mt-1">Your practice overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <DashboardCard title="Today's Appointments" value={stats.todayAppointments || 0} icon="📅" color="blue" />
        <DashboardCard title="Total Patients" value={stats.totalPatients || 0} icon="👥" color="emerald" />
        <DashboardCard title="Pending" value={stats.pendingReports || 0} icon="📋" color="amber" />
        <DashboardCard title="Rating" value={stats.rating || 'N/A'} icon="⭐" color="purple" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold font-display text-slate-800">Recent Appointments</h2>
            <Link to="/doctor/appointments" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <div className="card text-center py-10"><p className="text-slate-400">No appointments yet</p></div>
          ) : (
            <div className="space-y-4">
              {recent.map(a => (
                <div key={a._id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={a.patientId?.image || 'https://i.pravatar.cc/40'} className="w-10 h-10 rounded-xl object-cover" alt="" />
                      <div>
                        <p className="font-semibold text-slate-800">{a.patientId?.name}</p>
                        <p className="text-xs text-slate-400">{a.date} • {a.time}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${a.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : a.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: 'Add Prescription', icon: '💊', to: '/doctor/prescription', color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
              { label: 'Set Availability', icon: '🕐', to: '/doctor/availability', color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' },
              { label: 'View Appointments', icon: '📅', to: '/doctor/appointments', color: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
              { label: 'My Profile', icon: '👤', to: '/doctor/profile', color: 'bg-purple-50 hover:bg-purple-100 text-purple-700' },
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
export default DoctorDashboard;
