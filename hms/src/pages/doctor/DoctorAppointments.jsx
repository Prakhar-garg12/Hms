import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDoctorAppointments, updateAppointment } from '../../services/api';

const statusColors = { confirmed:'badge-green', pending:'badge-yellow', completed:'badge-blue', cancelled:'badge-red', rejected:'badge-red' };

const DoctorAppointments = () => {
  const { showToast } = useApp();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getDoctorAppointments();
        setAppointments(res.data.data || []);
      } catch { showToast('Failed to load', 'error'); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateAppointment(id, { status });
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status } : a));
      showToast(`Marked as ${status}`);
    } catch { showToast('Update failed', 'error'); }
  };

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  if (loading) return <LoadingSpinner size="lg" text="Loading appointments..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Appointments</h1>
      <p className="text-slate-500 mb-6">Manage your patient appointments</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {['all','confirmed','pending','completed','cancelled'].map(f => (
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
                <div className="flex items-center gap-4">
                  <img src={a.patientId?.image || 'https://i.pravatar.cc/48'} className="w-12 h-12 rounded-xl object-cover" alt="" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={statusColors[a.status] || 'badge-blue'}>{a.status}</span>
                      <span className="text-xs text-slate-400">{a.type}</span>
                    </div>
                    <h4 className="font-semibold text-slate-800">{a.patientId?.name || 'Patient'}</h4>
                    <p className="text-xs text-slate-400">{a.patientId?.email}</p>
                    <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                      <span>📅 {a.date}</span><span>🕐 {a.time}</span>
                    </div>
                    {a.reason && <p className="text-xs text-slate-400 mt-1">Reason: {a.reason}</p>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="font-bold text-slate-800">₹{a.fees}</p>
                  {a.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleStatus(a._id, 'confirmed')} className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-200 font-medium">Confirm</button>
                      <button onClick={() => handleStatus(a._id, 'rejected')} className="text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-200 font-medium">Reject</button>
                    </div>
                  )}
                  {a.status === 'confirmed' && (
                    <button onClick={() => handleStatus(a._id, 'completed')} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-200 font-medium">Mark Complete</button>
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
export default DoctorAppointments;
