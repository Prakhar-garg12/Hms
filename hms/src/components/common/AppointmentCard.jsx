const statusConfig = {
  confirmed: { label: 'Confirmed', cls: 'badge-green' },
  pending: { label: 'Pending', cls: 'badge-yellow' },
  completed: { label: 'Completed', cls: 'badge-blue' },
  cancelled: { label: 'Cancelled', cls: 'badge-red' },
};

const AppointmentCard = ({ appointment, onCancel, showPatient = false }) => {
  const s = statusConfig[appointment.status] || statusConfig.pending;
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={s.cls}>{s.label}</span>
            <span className="text-xs text-slate-400">{appointment.type}</span>
          </div>
          <h4 className="font-semibold text-slate-800 font-display">
            {showPatient ? appointment.patientName : appointment.doctorName}
          </h4>
          <p className="text-sm text-blue-600">{appointment.specialty}</p>
          <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
            <span>📅 {appointment.date}</span>
            <span>🕐 {appointment.time}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold text-slate-800">₹{appointment.fee}</p>
          {appointment.status === 'confirmed' || appointment.status === 'pending' ? (
            <button onClick={() => onCancel?.(appointment.id)} className="text-xs text-red-500 hover:text-red-700 mt-2">Cancel</button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
export default AppointmentCard;
