import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { doctors } from '../../utils/dummyData';

const DoctorDetailPage = () => {
  const { id } = useParams();
  const doctor = doctors.find(d => d.id === Number(id));
  const [selectedSlot, setSelectedSlot] = useState(null);

  if (!doctor) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">😕</div>
        <p className="text-slate-500">Doctor not found.</p>
        <Link to="/doctors" className="btn-primary mt-4 inline-block">Back to Doctors</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1">
          <span className="text-xl font-bold font-display text-blue-600">Medi</span>
          <span className="text-xl font-bold font-display text-slate-800">Care</span>
        </Link>
        <Link to="/doctors" className="text-sm text-slate-500 hover:text-slate-800">← Back to Doctors</Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left */}
          <div className="md:col-span-2 space-y-6">
            <div className="card">
              <div className="flex items-start gap-6">
                <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h1 className="text-2xl font-bold font-display text-slate-900">{doctor.name}</h1>
                  <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                  <p className="text-sm text-slate-500 mt-1">{doctor.education}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm">
                    <span className="flex items-center gap-1">⭐ <span className="font-semibold">{doctor.rating}</span></span>
                    <span className="text-slate-300">|</span>
                    <span>{doctor.experience} years exp.</span>
                    <span className="text-slate-300">|</span>
                    <span>{doctor.patients}+ patients</span>
                  </div>
                  <span className={`inline-block mt-3 text-xs px-3 py-1 rounded-full font-medium ${doctor.available ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                    {doctor.available ? '✓ Available Today' : '✗ Not Available'}
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="font-semibold font-display text-slate-800 mb-3">About</h2>
              <p className="text-slate-600 text-sm leading-relaxed">{doctor.about}</p>
            </div>
          </div>

          {/* Right — Booking */}
          <div className="space-y-6">
            <div className="card">
              <div className="text-center mb-4">
                <p className="text-3xl font-bold font-display text-slate-900">₹{doctor.fee}</p>
                <p className="text-sm text-slate-400">Consultation fee</p>
              </div>
              <h3 className="font-semibold text-slate-700 text-sm mb-3">Select a Time Slot</h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {doctor.slots.map(slot => (
                  <button key={slot} onClick={() => setSelectedSlot(slot)}
                    className={`text-xs font-medium py-2 px-3 rounded-lg border transition-all ${selectedSlot === slot ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                    {slot}
                  </button>
                ))}
              </div>
              <Link to={`/patient/book?doctorId=${doctor.id}&slot=${selectedSlot || ''}`}
                className={`btn-primary w-full text-center block text-sm ${!selectedSlot ? 'opacity-50 pointer-events-none' : ''}`}>
                Book Appointment
              </Link>
              {!selectedSlot && <p className="text-xs text-center text-slate-400 mt-2">Please select a time slot</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DoctorDetailPage;
