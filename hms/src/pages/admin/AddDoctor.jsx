import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { addDoctor } from '../../services/api';

const specialties = ['Cardiologist','Neurologist','Pediatrician','Orthopedic','Dermatologist','General Physician','Oncologist','Gynecologist','ENT Specialist','Psychiatrist'];

const AddDoctor = () => {
  const { showToast } = useApp();
  const [form, setForm] = useState({ name:'', email:'', phone:'', clerkId:'', specialization:'', experience:'', fees:'', education:'', about:'', gender:'Male' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.clerkId || !form.specialization || !form.fees)
      return showToast('Required: Name, Email, Clerk ID, Specialization, Fees', 'error');
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (image) formData.append('image', image);
      await addDoctor(formData);
      showToast('Doctor added successfully!');
      setForm({ name:'', email:'', phone:'', clerkId:'', specialization:'', experience:'', fees:'', education:'', about:'', gender:'Male' });
      setImage(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add doctor', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Add New Doctor</h1>
      <p className="text-slate-500 mb-8">Register a new doctor to the system</p>

      <div className="card space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          {[['Full Name *', 'name', 'text'], ['Email *', 'email', 'email'], ['Phone', 'phone', 'tel'], ['Clerk User ID *', 'clerkId', 'text']].map(([label, key, type]) => (
            <div key={key} className={key === 'name' || key === 'clerkId' ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
              <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={`Enter ${label.replace(' *','').toLowerCase()}`} className="input-field" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Specialization *</label>
            <select value={form.specialization} onChange={e => set('specialization', e.target.value)} className="input-field">
              <option value="">Select specialty</option>
              {specialties.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Gender</label>
            <select value={form.gender} onChange={e => set('gender', e.target.value)} className="input-field">
              {['Male','Female','Other'].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          {[['Years of Experience', 'experience', 'number'], ['Consultation Fee (₹)', 'fees', 'number']].map(([label, key, type]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
              <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} className="input-field" />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Education</label>
            <input type="text" value={form.education} onChange={e => set('education', e.target.value)} placeholder="e.g. MBBS, MD - AIIMS Delhi" className="input-field" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">About</label>
            <textarea value={form.about} onChange={e => set('about', e.target.value)} rows={3} className="input-field resize-none" />
          </div>
        </div>

        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
          <div className="text-3xl mb-2">📸</div>
          <p className="text-sm text-slate-500 mb-3">{image ? `Selected: ${image.name}` : 'Upload doctor photo'}</p>
          <label className="btn-secondary text-sm cursor-pointer">
            Choose Photo
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} className="hidden" />
          </label>
        </div>

        <button onClick={handleSubmit} disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50">
          {loading ? 'Adding...' : '✓ Add Doctor'}
        </button>
      </div>
    </div>
  );
};
export default AddDoctor;
