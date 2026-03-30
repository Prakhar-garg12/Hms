import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = ['08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM'];

const initSchedule = () => days.reduce((acc, d) => {
  acc[d] = { active: d !== 'Sunday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] };
  return acc;
}, {});

const AvailabilitySlots = () => {
  const { showToast } = useApp();
  const [schedule, setSchedule] = useState(initSchedule());

  const toggleDay = (day) => setSchedule(s => ({ ...s, [day]: { ...s[day], active: !s[day].active } }));
  const toggleSlot = (day, slot) => setSchedule(s => {
    const slots = s[day].slots.includes(slot) ? s[day].slots.filter(x => x !== slot) : [...s[day].slots, slot];
    return { ...s, [day]: { ...s[day], slots } };
  });

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Availability Slots</h1>
      <p className="text-slate-500 mb-8">Set your weekly schedule and available time slots</p>

      <div className="space-y-4">
        {days.map(day => (
          <div key={day} className="card">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button onClick={() => toggleDay(day)}
                  className={`w-10 h-6 rounded-full transition-colors relative ${schedule[day].active ? 'bg-blue-600' : 'bg-slate-300'}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${schedule[day].active ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
                <span className="font-semibold text-slate-800 font-display">{day}</span>
              </div>
              {schedule[day].active && (
                <span className="text-xs text-slate-500">{schedule[day].slots.length} slots selected</span>
              )}
            </div>
            {schedule[day].active && (
              <div className="flex flex-wrap gap-2">
                {timeSlots.map(slot => (
                  <button key={slot} onClick={() => toggleSlot(day, slot)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${schedule[day].slots.includes(slot) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                    {slot}
                  </button>
                ))}
              </div>
            )}
            {!schedule[day].active && <p className="text-sm text-slate-400">Not available on this day</p>}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={() => showToast('Availability schedule saved!')} className="btn-primary px-8">Save Schedule</button>
      </div>
    </div>
  );
};
export default AvailabilitySlots;
