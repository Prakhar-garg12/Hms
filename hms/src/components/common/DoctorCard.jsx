import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => (
  <div className="card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
    <div className="flex items-start gap-4">
      <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-slate-800 font-display">{doctor.name}</h3>
            <p className="text-sm text-blue-600 font-medium">{doctor.specialty}</p>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${doctor.available ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
            {doctor.available ? 'Available' : 'Unavailable'}
          </span>
        </div>
        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
          <span>⭐ {doctor.rating}</span>
          <span>🏥 {doctor.experience} yrs</span>
          <span>👥 {doctor.patients}+ patients</span>
        </div>
      </div>
    </div>
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
      <span className="font-bold text-slate-800">₹{doctor.fee} <span className="text-xs font-normal text-slate-400">/ consultation</span></span>
      <Link to={`/doctors/${doctor.id}`} className="btn-primary text-sm py-1.5">View Profile</Link>
    </div>
  </div>
);
export default DoctorCard;
