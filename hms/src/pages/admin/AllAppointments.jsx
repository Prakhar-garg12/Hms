import { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useApp } from '../../context/AppContext';
import { getAllAppointments } from '../../services/api';
import axios from 'axios';

const statusConfig = { confirmed: 'badge-green', pending: 'badge-yellow', completed: 'badge-blue', cancelled: 'badge-red', rejected: 'badge-red' };

const AllAppointments = () => {
  const { showToast } = useApp();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllAppointments();
        setAppointments(res.data.data.appointments || []);
      } catch {
        showToast('Failed to load appointments', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = appointments.filter(a => {
    const matchFilter = filter === 'all' || a.status === filter;
    const patientName = a.patientId?.name || '';
    const doctorName = a.doctorId?.userId?.name || '';
    const matchSearch = patientName.toLowerCase().includes(search.toLowerCase()) || doctorName.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  if (loading) return <LoadingSpinner size="lg" text="Loading appointments..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">All Appointments</h1>
      <p className="text-slate-500 mb-6">View and manage all hospital appointments</p>

      <div className="card mb-6 flex flex-col md:flex-row gap-4">
        <input type="text" placeholder="Search by patient or doctor..." value={search} onChange={e => setSearch(e.target.value)} className="input-field flex-1" />
        <div className="flex flex-wrap gap-2">
          {['all', 'confirmed', 'pending', 'completed', 'cancelled'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Patient', 'Doctor', 'Date & Time', 'Type', 'Fee', 'Payment', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(a => (
                <tr key={a._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-slate-800">{a.patientId?.name || 'N/A'}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-slate-800">{a.doctorId?.userId?.name || 'N/A'}</p>
                    <p className="text-xs text-blue-600">{a.doctorId?.specialization}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-slate-700">{a.date}</p>
                    <p className="text-xs text-slate-400">{a.time}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{a.type}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-800">₹{a.fees}</td>
                  <td className="px-4 py-3"><span className={a.paymentStatus === 'paid' ? 'badge-green' : 'badge-yellow'}>{a.paymentStatus}</span></td>
                  <td className="px-4 py-3"><span className={statusConfig[a.status] || 'badge-blue'}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-slate-400">No appointments found.</div>}
        </div>
      </div>
    </div>
  );
};
export default AllAppointments;
