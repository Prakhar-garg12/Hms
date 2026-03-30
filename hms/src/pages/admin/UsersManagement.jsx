import { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useApp } from '../../context/AppContext';
import { getAllUsers, toggleUserStatus } from '../../services/api';

const roleColors = { admin: 'badge-red', doctor: 'badge-blue', patient: 'badge-green' };

const UsersManagement = () => {
  const { showToast } = useApp();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers();
        setUsers(res.data.data || []);
      } catch {
        showToast('Failed to load users', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleToggle = async (id) => {
    try {
      const res = await toggleUserStatus(id);
      setUsers(prev => prev.map(u => u._id === id ? res.data.data : u));
      showToast('User status updated.');
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  if (loading) return <LoadingSpinner size="lg" text="Loading users..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Users Management</h1>
      <p className="text-slate-500 mb-6">Manage all registered users</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Users', value: users.length, icon: '👥', color: 'bg-blue-50 text-blue-700' },
          { label: 'Doctors', value: users.filter(u => u.role === 'doctor').length, icon: '👨‍⚕️', color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Patients', value: users.filter(u => u.role === 'patient').length, icon: '🏥', color: 'bg-purple-50 text-purple-700' },
        ].map(s => (
          <div key={s.label} className={`card flex items-center gap-4 ${s.color}`}>
            <span className="text-3xl">{s.icon}</span>
            <div><p className="text-2xl font-bold font-display">{s.value}</p><p className="text-sm opacity-70">{s.label}</p></div>
          </div>
        ))}
      </div>

      <div className="card mb-6 flex flex-col md:flex-row gap-4">
        <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="input-field flex-1" />
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input-field md:w-40">
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="doctor">Doctor</option>
          <option value="patient">Patient</option>
        </select>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['User', 'Role', 'Joined', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(u => (
                <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 font-bold text-sm">{u.name?.[0] || '?'}</div>
                      <div>
                        <p className="font-medium text-slate-800 text-sm">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4"><span className={roleColors[u.role] || 'badge-blue'}>{u.role}</span></td>
                  <td className="px-4 py-4 text-sm text-slate-600">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4"><span className={u.isActive ? 'badge-green' : 'badge-red'}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-4">
                    <button onClick={() => handleToggle(u._id)} className="text-xs text-blue-600 hover:underline font-medium">
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-slate-400">No users found.</div>}
        </div>
      </div>
    </div>
  );
};
export default UsersManagement;
