import { Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { doctors } from '../../utils/dummyData';
import DoctorCard from '../../components/common/DoctorCard';

const HomePage = () => {
  const { isSignedIn, user } = useUser();
  const role = user?.publicMetadata?.role;

  const stats = [
    { label: 'Expert Doctors', value: '200+', icon: '👨‍⚕️' },
    { label: 'Happy Patients', value: '50K+', icon: '❤️' },
    { label: 'Specialties', value: '30+', icon: '🏥' },
    { label: 'Awards Won', value: '15+', icon: '🏆' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold font-display text-blue-600">Medi</span>
          <span className="text-2xl font-bold font-display text-slate-800">Care</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600 font-medium">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/doctors" className="hover:text-blue-600 transition-colors">Doctors</Link>
          <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
        </div>
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <Link to={`/${role || 'patient'}`} className="btn-primary text-sm">Go to Dashboard</Link>
          ) : (
            <>
              <Link to="/sign-in" className="btn-secondary text-sm">Sign In</Link>
              <Link to="/sign-up" className="btn-primary text-sm">Get Started</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-6 py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">🏥 Trusted Healthcare Platform</span>
            <h1 className="text-5xl md:text-6xl font-bold font-display text-slate-900 leading-tight mb-6">
              Your Health,<br /><span className="text-blue-600">Our Priority</span>
            </h1>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed">Connect with top doctors, book appointments instantly, and manage your health records — all in one place.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/doctors" className="btn-primary px-6 py-3 text-base">Find a Doctor</Link>
              <Link to="/sign-up" className="btn-secondary px-6 py-3 text-base">Book Appointment</Link>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://i.pravatar.cc/60?img=47" className="w-14 h-14 rounded-2xl" alt="doctor" />
                <div>
                  <p className="font-semibold font-display text-slate-800">Dr. Aisha Khan</p>
                  <p className="text-sm text-blue-600">Cardiologist</p>
                  <div className="flex items-center gap-1 mt-0.5"><span className="text-yellow-400 text-sm">★★★★★</span><span className="text-xs text-slate-500">4.9</span></div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-2xl p-4 mb-4">
                <p className="text-xs text-slate-500 mb-2">Next Available Slots</p>
                <div className="flex flex-wrap gap-2">
                  {['09:00 AM', '10:00 AM', '02:00 PM'].map(t => (
                    <span key={t} className="bg-white text-blue-700 text-xs font-medium px-3 py-1.5 rounded-lg border border-blue-100">{t}</span>
                  ))}
                </div>
              </div>
              <Link to="/doctors/1" className="btn-primary w-full text-center block text-sm">Book Appointment — ₹500</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className="text-3xl font-bold font-display">{s.value}</div>
              <div className="text-blue-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-display text-slate-900 mb-4">Our Expert Doctors</h2>
            <p className="text-slate-500">Meet our team of highly qualified medical professionals</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.slice(0, 3).map(d => <DoctorCard key={d.id} doctor={d} />)}
          </div>
          <div className="text-center mt-10">
            <Link to="/doctors" className="btn-primary px-8 py-3">View All Doctors</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-display text-slate-900 mb-4">Our Services</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '📅', title: 'Easy Appointment Booking', desc: 'Book appointments with top doctors in just a few clicks, anytime anywhere.' },
              { icon: '💊', title: 'Digital Prescriptions', desc: 'Access your prescriptions and medical history securely online.' },
              { icon: '📁', title: 'Health Records', desc: 'Upload and manage all your medical reports in one secure place.' },
            ].map(s => (
              <div key={s.title} className="card text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold font-display text-slate-800 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl font-bold font-display text-blue-400">Medi</span>
            <span className="text-2xl font-bold font-display text-white">Care</span>
          </div>
          <p className="text-sm">© 2024 MediCare HMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
export default HomePage;
