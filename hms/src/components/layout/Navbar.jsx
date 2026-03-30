import { UserButton, useUser } from '@clerk/clerk-react';
import { useApp } from '../../context/AppContext';

const Navbar = () => {
  const { user } = useUser();
  const { sidebarOpen, setSidebarOpen, role } = useApp();
  const roleColors = { admin: 'bg-purple-100 text-purple-700', doctor: 'bg-blue-100 text-blue-700', patient: 'bg-emerald-100 text-emerald-700' };

  return (
    <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold font-display text-blue-600">Medi</span>
          <span className="text-xl font-bold font-display text-slate-800">Care</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {role && <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${roleColors[role] || 'bg-slate-100 text-slate-600'}`}>{role}</span>}
        <span className="text-sm text-slate-600 hidden sm:block">{user?.firstName} {user?.lastName}</span>
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
};
export default Navbar;
