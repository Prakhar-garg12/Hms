import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import DashboardCard from '../../components/common/DashboardCard';
import AppointmentCard from '../../components/common/AppointmentCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyAppointments, getMyPrescriptions, getMyReports } from '../../services/api';

const PatientDashboard = () => {
  const { user } = useUser();
  const [upcoming, setUpcoming] = useState([]);
  const [stats, setStats] = useState({ appointments: 0, prescriptions: 0, reports: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apptRes, prescRes, repRes] = await Promise.all([
          getMyAppointments(),
          getMyPrescriptions(),
          getMyReports(),
        ]);
        const appts = apptRes.data.data || [];
        setUpcoming(appts.filter(a => ['confirmed','pending'].includes(a.status)).slice(0, 2));
        setStats({ appointments: appts.length, prescriptions: prescRes.data.data?.length || 0, reports: repRes.data.data?.length || 0 });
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
        <h1 className="text-3xl font-bold font-display text-slate-900">Welcome back, {user?.firstName || 'Patient'} 👋</h1>
        <p className="text-slate-500 mt-1">Here's your health overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <DashboardCard title="Total Appointments" value={stats.appointments} icon="📅" color="blue" />
        <DashboardCard title="Upcoming" value={upcoming.length} icon="🏥" color="emerald" />
        <DashboardCard title="Prescriptions" value={stats.prescriptions} icon="💊" color="purple" />
        <DashboardCard title="Reports" value={stats.reports} icon="📁" color="amber" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold font-display text-slate-800">Upcoming Appointments</h2>
            <Link to="/patient/appointments" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="card text-center py-10">
              <div className="text-4xl mb-3">📅</div>
              <p className="text-slate-500 mb-4">No upcoming appointments</p>
              <Link to="/patient/book" className="btn-primary text-sm">Book Now</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {upcoming.map(a => (
                <AppointmentCard key={a._id} appointment={{ ...a, id: a._id, doctorName: a.doctorId?.userId?.name, specialty: a.doctorId?.specialization, fee: a.fees }} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: 'Book Appointment', icon: '🏥', to: '/patient/book', color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
              { label: 'View Prescriptions', icon: '💊', to: '/patient/prescriptions', color: 'bg-purple-50 hover:bg-purple-100 text-purple-700' },
              { label: 'Upload Reports', icon: '📁', to: '/patient/reports', color: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
              { label: 'Find Doctors', icon: '👨‍⚕️', to: '/doctors', color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' },
            ].map(action => (
              <Link key={action.label} to={action.to} className={`flex items-center gap-3 p-4 rounded-xl font-medium text-sm transition-colors ${action.color}`}>
                <span className="text-xl">{action.icon}</span>{action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default PatientDashboard;
