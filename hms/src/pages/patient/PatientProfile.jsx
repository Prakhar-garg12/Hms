import { useUser } from '@clerk/clerk-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const PatientProfile = () => {
  const { user } = useUser();
  const { showToast } = useApp();
  const [form, setForm] = useState({ phone: '+91 98765 43210', dob: '1995-06-15', gender: 'Male', blood: 'O+', address: '123 Main Street, Indore, MP', emergency: '+91 99887 76655', allergies: 'None', conditions: 'None' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">My Profile</h1>
      <p className="text-slate-500 mb-8">Manage your personal and medical information</p>

      {/* Avatar */}
      <div className="card mb-6 flex items-center gap-6">
        <div className="relative">
          <img src={user?.imageUrl || 'https://i.pravatar.cc/80'} className="w-20 h-20 rounded-2xl object-cover" alt="avatar" />
          <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">✏️</button>
        </div>
        <div>
          <h2 className="text-xl font-semibold font-display text-slate-800">{user?.fullName || 'Patient Name'}</h2>
          <p className="text-slate-500 text-sm">{user?.primaryEmailAddress?.emailAddress}</p>
          <span className="badge-blue mt-2">Patient</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold font-display text-slate-800 mb-4">Personal Information</h3>
          <div className="space-y-4">
            {[['Phone', 'phone', 'tel'], ['Date of Birth', 'dob', 'date'], ['Address', 'address', 'text']].map(([label, key, type]) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} className="input-field" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Gender</label>
              <select value={form.gender} onChange={e => set('gender', e.target.value)} className="input-field">
                {['Male', 'Female', 'Other'].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold font-display text-slate-800 mb-4">Medical Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Blood Group</label>
              <select value={form.blood} onChange={e => set('blood', e.target.value)} className="input-field">
                {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            {[['Emergency Contact', 'emergency', 'tel'], ['Known Allergies', 'allergies', 'text'], ['Existing Conditions', 'conditions', 'text']].map(([label, key, type]) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} className="input-field" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={() => showToast('Profile updated successfully!')} className="btn-primary px-8">Save Changes</button>
      </div>
    </div>
  );
};
export default PatientProfile;
