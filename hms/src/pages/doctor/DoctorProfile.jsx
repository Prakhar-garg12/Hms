import { useUser } from '@clerk/clerk-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const DoctorProfile = () => {
  const { user } = useUser();
  const { showToast } = useApp();
  const [form, setForm] = useState({ specialty: 'Cardiologist', experience: '12', fee: '500', phone: '+91 98765 43210', education: 'MBBS, MD - AIIMS Delhi', about: 'Specialist in cardiac care with 12+ years of experience.', languages: 'English, Hindi' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">My Profile</h1>
      <p className="text-slate-500 mb-8">Manage your professional information</p>

      <div className="card mb-6 flex items-center gap-6">
        <div className="relative">
          <img src={user?.imageUrl || 'https://i.pravatar.cc/80?img=68'} className="w-20 h-20 rounded-2xl" alt="avatar" />
          <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">✏️</button>
        </div>
        <div>
          <h2 className="text-xl font-semibold font-display text-slate-800">{user?.fullName || 'Doctor Name'}</h2>
          <p className="text-slate-500 text-sm">{user?.primaryEmailAddress?.emailAddress}</p>
          <span className="badge-blue mt-2">Doctor</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold font-display text-slate-800 mb-4">Professional Details</h3>
          <div className="space-y-4">
            {[['Specialty', 'specialty', 'text'], ['Years of Experience', 'experience', 'number'], ['Consultation Fee (₹)', 'fee', 'number'], ['Phone', 'phone', 'tel'], ['Education', 'education', 'text']].map(([label, key, type]) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} className="input-field" />
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold font-display text-slate-800 mb-4">About & Skills</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">About</label>
              <textarea value={form.about} onChange={e => set('about', e.target.value)} rows={5} className="input-field resize-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Languages</label>
              <input type="text" value={form.languages} onChange={e => set('languages', e.target.value)} className="input-field" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={() => showToast('Profile updated!')} className="btn-primary px-8">Save Changes</button>
      </div>
    </div>
  );
};
export default DoctorProfile;
