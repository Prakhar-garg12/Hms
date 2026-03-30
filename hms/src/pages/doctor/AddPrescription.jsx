import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDoctorAppointments, addPrescription } from '../../services/api';

const emptyMed = { name:'', dose:'', frequency:'', duration:'' };

const AddPrescription = () => {
  const { showToast } = useApp();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ appointmentId:'', patientId:'', diagnosis:'', notes:'', medicines:[{ ...emptyMed }] });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getDoctorAppointments({ status: 'confirmed' });
        setAppointments(res.data.data || []);
      } catch { showToast('Failed to load appointments', 'error'); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const setMed = (i, k, v) => setForm(f => {
    const meds = [...f.medicines];
    meds[i] = { ...meds[i], [k]: v };
    return { ...f, medicines: meds };
  });
  const addMed = () => setForm(f => ({ ...f, medicines: [...f.medicines, { ...emptyMed }] }));
  const removeMed = (i) => setForm(f => ({ ...f, medicines: f.medicines.filter((_,idx) => idx !== i) }));

  const handleAppointmentChange = (apptId) => {
    const appt = appointments.find(a => a._id === apptId);
    set('appointmentId', apptId);
    if (appt) set('patientId', appt.patientId?._id || appt.patientId);
  };

  const handleSubmit = async () => {
    if (!form.appointmentId || !form.diagnosis || !form.medicines[0].name)
      return showToast('Please fill all required fields.', 'error');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('appointmentId', form.appointmentId);
      formData.append('patientId', form.patientId);
      formData.append('diagnosis', form.diagnosis);
      formData.append('notes', form.notes);
      formData.append('medicines', JSON.stringify(form.medicines));
      await addPrescription(formData);
      showToast('Prescription added successfully!');
      setForm({ appointmentId:'', patientId:'', diagnosis:'', notes:'', medicines:[{ ...emptyMed }] });
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add prescription', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading..." />;

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Add Prescription</h1>
      <p className="text-slate-500 mb-8">Create a digital prescription for your patient</p>

      <div className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Select Appointment *</label>
          <select value={form.appointmentId} onChange={e => handleAppointmentChange(e.target.value)} className="input-field">
            <option value="">Select confirmed appointment</option>
            {appointments.map(a => (
              <option key={a._id} value={a._id}>{a.patientId?.name} — {a.date} {a.time}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Diagnosis *</label>
          <input type="text" value={form.diagnosis} onChange={e => set('diagnosis', e.target.value)} placeholder="e.g. Hypertension" className="input-field" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-slate-700">Medicines</label>
            <button onClick={addMed} className="text-sm text-blue-600 hover:underline font-medium">+ Add</button>
          </div>
          <div className="space-y-3">
            {form.medicines.map((m, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-sm font-medium text-slate-600">Medicine {i+1}</span>
                  {form.medicines.length > 1 && <button onClick={() => removeMed(i)} className="text-xs text-red-400">Remove</button>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="Medicine name" value={m.name} onChange={e => setMed(i,'name',e.target.value)} className="input-field col-span-2" />
                  <input type="text" placeholder="Dose e.g. 5mg" value={m.dose} onChange={e => setMed(i,'dose',e.target.value)} className="input-field" />
                  <input type="text" placeholder="Frequency" value={m.frequency} onChange={e => setMed(i,'frequency',e.target.value)} className="input-field" />
                  <input type="text" placeholder="Duration" value={m.duration} onChange={e => setMed(i,'duration',e.target.value)} className="input-field col-span-2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Notes</label>
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} className="input-field resize-none" />
        </div>

        <button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full py-3 disabled:opacity-50">
          {submitting ? 'Saving...' : '✓ Save Prescription'}
        </button>
      </div>
    </div>
  );
};
export default AddPrescription;
