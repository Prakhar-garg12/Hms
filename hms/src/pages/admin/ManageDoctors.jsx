import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useApp } from '../../context/AppContext';
import { getAllUsers, deleteDoctor, approveDoctor } from '../../services/api';

const ManageDoctors = () => {
  const { showToast } = useApp();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await getAllUsers({ role: 'doctor' });
      setDoctors(res.data.data || []);
    } catch (err) {
      showToast('Failed to load doctors', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const confirmDelete = async () => {
    try {
      await deleteDoctor(deleteId);
      setDoctors(prev => prev.filter(d => d._id !== deleteId));
      showToast('Doctor removed.', 'error');
    } catch {
      showToast('Failed to delete doctor', 'error');
    } finally {
      setDeleteId(null);
    }
  };

  const filtered = doctors.filter(d =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner size="lg" text="Loading doctors..." />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900">Manage Doctors</h1>
          <p className="text-slate-500 mt-1">View and manage all registered doctors</p>
        </div>
        <Link to="/admin/add-doctor" className="btn-primary">+ Add Doctor</Link>
      </div>

      <div className="card mb-6">
        <input type="text" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} className="input-field" />
      </div>

      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Doctor', 'Email', 'Role', 'Joined', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(d => (
                <tr key={d._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img src={d.image || 'https://i.pravatar.cc/40'} className="w-10 h-10 rounded-xl object-cover" alt={d.name} />
                      <p className="font-medium text-slate-800 text-sm">{d.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-500">{d.email}</td>
                  <td className="px-4 py-4"><span className="badge-blue capitalize">{d.role}</span></td>
                  <td className="px-4 py-4 text-sm text-slate-500">{new Date(d.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4"><span className={d.isActive ? 'badge-green' : 'badge-red'}>{d.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-4">
                    <button onClick={() => setDeleteId(d._id)} className="text-xs text-red-400 hover:underline font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-slate-400">No doctors found.</div>}
        </div>
      </div>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Confirm Delete" size="sm">
        <p className="text-slate-600 mb-6">Are you sure you want to remove this doctor?</p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={confirmDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-lg transition-colors">Delete</button>
        </div>
      </Modal>
    </div>
  );
};
export default ManageDoctors;
