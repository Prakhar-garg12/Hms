import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyAppointments, cancelAppointment } from '../../services/api';

const statusConfig = { confirmed:'badge-green', pending:'badge-yellow', completed:'badge-blue', cancelled:'badge-red', rejected:'badge-red' };

const MyAppointments = () => {
  const { showToast } = useApp();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMyAppointments();
        setAppointments(res.data.data || []);
      } catch { showToast('Failed to load appointments', 'error'); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelAppointment(id);
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: 'cancelled' } : a));
      showToast('Appointment cancelled.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to cancel', 'error');
    }
  };

  const filters = ['all','confirmed','pending','completed','cancelled'];
  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  if (loading) return <LoadingSpinner size="lg" text="Loading appointments..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">My Appointments</h1>
      <p className="text-slate-500 mb-6">Manage all your medical appointments</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-16"><div className="text-5xl mb-4">📅</div><p className="text-slate-500">No appointments found.</p></div>
      ) : (
        <div className="space-y-4">
          {filtered.map(a => (
            <div key={a._id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={statusConfig[a.status] || 'badge-blue'}>{a.status}</span>
                    <span className="text-xs text-slate-400">{a.type}</span>
                  </div>
                  <h4 className="font-semibold text-slate-800 font-display">{a.doctorId?.userId?.name || 'Doctor'}</h4>
                  <p className="text-sm text-blue-600">{a.doctorId?.specialization}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span>📅 {a.date}</span>
                    <span>🕐 {a.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">₹{a.fees}</p>
                  <span className={`text-xs mt-1 block ${a.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}`}>{a.paymentStatus}</span>
                  {['confirmed','pending'].includes(a.status) && (
                    <button onClick={() => handleCancel(a._id)} className="text-xs text-red-500 hover:text-red-700 mt-2 block">Cancel</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default MyAppointments;
