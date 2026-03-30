import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DoctorCard from '../../components/common/DoctorCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDoctors } from '../../services/api';

const specialties = ['All','Cardiologist','Neurologist','Pediatrician','Orthopedic','Dermatologist','General Physician'];

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('All');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getDoctors();
        setDoctors(res.data.data || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  // Normalize doctor for DoctorCard
  const normalized = doctors.map(d => ({
    id: d._id,
    name: d.userId?.name || 'Doctor',
    specialty: d.specialization,
    experience: d.experience,
    rating: d.rating || 4.5,
    patients: d.totalPatients || 0,
    fee: d.fees,
    available: d.approved,
    image: d.image || d.userId?.image || 'https://i.pravatar.cc/150',
    education: d.education,
    about: d.about,
    slots: d.availableSlots?.flatMap(s => s.times) || [],
  }));

  const filtered = normalized.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty?.toLowerCase().includes(search.toLowerCase());
    const matchSpec = specialty === 'All' || d.specialty === specialty;
    return matchSearch && matchSpec;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1">
          <span className="text-xl font-bold font-display text-blue-600">Medi</span>
          <span className="text-xl font-bold font-display text-slate-800">Care</span>
        </Link>
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800">← Back to Home</Link>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold font-display text-slate-900 mb-2">Find a Doctor</h1>
          <p className="text-slate-500">Browse our expert medical professionals</p>
        </div>

        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <input type="text" placeholder="Search by name or specialty..." value={search} onChange={e => setSearch(e.target.value)} className="input-field flex-1" />
            <select value={specialty} onChange={e => setSpecialty(e.target.value)} className="input-field md:w-56">
              {specialties.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {loading ? <LoadingSpinner size="lg" text="Loading doctors..." /> : (
          <>
            <p className="text-sm text-slate-500 mb-4">{filtered.length} doctor{filtered.length !== 1 ? 's' : ''} found</p>
            {filtered.length === 0 ? (
              <div className="card text-center py-16"><div className="text-5xl mb-4">🔍</div><p className="text-slate-500">No doctors found.</p></div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(d => <DoctorCard key={d.id} doctor={d} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
export default DoctorsPage;
