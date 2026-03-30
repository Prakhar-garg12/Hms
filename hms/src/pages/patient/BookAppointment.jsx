import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDoctors, bookAppointment, createCheckoutSession } from '../../services/api';

const BookAppointment = () => {
  const [params] = useSearchParams();
  const { showToast } = useApp();
  const [step, setStep] = useState(1);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(null);
  const [selected, setSelected] = useState({ doctorId: params.get('doctorId') || '', slot: params.get('slot') || '', date: '', type: 'In-Person', reason: '' });

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getDoctors();
        setDoctors(res.data.data || []);
      } catch { showToast('Failed to load doctors', 'error'); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const doctor = doctors.find(d => d._id === selected.doctorId);

  const handleBook = async () => {
    setBooking(true);
    try {
      const res = await bookAppointment({ doctorId: selected.doctorId, date: selected.date, time: selected.slot, type: selected.type, reason: selected.reason });
      setBooked(res.data.data);
      showToast('Appointment booked!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Booking failed', 'error');
    } finally {
      setBooking(false);
    }
  };

  const handlePayment = async () => {
    try {
      const res = await createCheckoutSession({ appointmentId: booked._id });
      window.location.href = res.data.data.url;
    } catch {
      showToast('Payment setup failed', 'error');
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading doctors..." />;

  if (booked) return (
    <div className="max-w-md mx-auto mt-16 card text-center">
      <div className="text-5xl mb-4">✅</div>
      <h2 className="text-2xl font-bold font-display text-slate-900 mb-2">Appointment Booked!</h2>
      <p className="text-slate-500 mb-6">With <strong>{doctor?.userId?.name}</strong></p>
      <div className="bg-slate-50 rounded-xl p-4 text-left text-sm space-y-2 mb-6">
        <div className="flex justify-between"><span className="text-slate-500">Date</span><span className="font-medium">{selected.date}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Time</span><span className="font-medium">{selected.slot}</span></div>
        <div className="flex justify-between border-t pt-2 mt-2"><span className="font-semibold">Fee</span><span className="font-bold text-blue-600">₹{doctor?.fees}</span></div>
      </div>
      <div className="flex gap-3">
        <button onClick={handlePayment} className="btn-primary flex-1">💳 Pay Now</button>
        <Link to="/patient/appointments" className="btn-secondary flex-1 text-center">View Later</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Book Appointment</h1>
      <p className="text-slate-500 mb-8">Complete the steps below</p>

      <div className="flex items-center gap-2 mb-8">
        {[1,2,3].map(s => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{s}</div>
            <span className={`text-xs font-medium hidden sm:block ${step >= s ? 'text-blue-600' : 'text-slate-400'}`}>{['Select Doctor','Choose Slot','Confirm'][s-1]}</span>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <div className="card">
        {step === 1 && (
          <div>
            <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Select a Doctor</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {doctors.filter(d => d.approved).map(d => (
                <div key={d._id} onClick={() => setSelected(s => ({ ...s, doctorId: d._id }))}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selected.doctorId === d._id ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <img src={d.image || d.userId?.image || 'https://i.pravatar.cc/48'} className="w-12 h-12 rounded-xl object-cover" alt={d.userId?.name} />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">{d.userId?.name}</p>
                    <p className="text-sm text-blue-600">{d.specialization}</p>
                  </div>
                  <span className="font-bold text-slate-800">₹{d.fees}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setStep(2)} disabled={!selected.doctorId} className="btn-primary w-full mt-6 disabled:opacity-50">Next →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Choose Date & Slot</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
                <input type="date" value={selected.date} onChange={e => setSelected(s => ({ ...s, date: e.target.value }))} min={new Date().toISOString().split('T')[0]} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Time Slots</label>
                <div className="grid grid-cols-3 gap-2">
                  {(doctor?.availableSlots?.flatMap(s => s.times) || ['09:00 AM','10:00 AM','11:00 AM','02:00 PM','03:00 PM']).map(slot => (
                    <button key={slot} onClick={() => setSelected(s => ({ ...s, slot }))}
                      className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${selected.slot === slot ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Type</label>
                <div className="flex gap-3">
                  {['In-Person','Video'].map(t => (
                    <button key={t} onClick={() => setSelected(s => ({ ...s, type: t }))}
                      className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all ${selected.type === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                      {t === 'Video' ? '📹' : '🏥'} {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason</label>
                <textarea value={selected.reason} onChange={e => setSelected(s => ({ ...s, reason: e.target.value }))} rows={3} className="input-field resize-none" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">← Back</button>
              <button onClick={() => setStep(3)} disabled={!selected.slot || !selected.date} className="btn-primary flex-1 disabled:opacity-50">Next →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">Confirm</h2>
            <div className="bg-slate-50 rounded-xl p-5 space-y-3 text-sm mb-6">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <img src={doctor?.image || 'https://i.pravatar.cc/48'} className="w-12 h-12 rounded-xl object-cover" alt="" />
                <div>
                  <p className="font-semibold text-slate-800">{doctor?.userId?.name}</p>
                  <p className="text-blue-600">{doctor?.specialization}</p>
                </div>
              </div>
              {[['Date', selected.date],['Time', selected.slot],['Type', selected.type],['Reason', selected.reason || 'Not specified']].map(([k,v]) => (
                <div key={k} className="flex justify-between"><span className="text-slate-500">{k}</span><span className="font-medium">{v}</span></div>
              ))}
              <div className="flex justify-between border-t pt-3"><span className="font-semibold">Fee</span><span className="font-bold text-xl text-blue-600">₹{doctor?.fees}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="btn-secondary flex-1">← Back</button>
              <button onClick={handleBook} disabled={booking} className="btn-primary flex-1 disabled:opacity-50">{booking ? 'Booking...' : '✓ Confirm'}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default BookAppointment;
