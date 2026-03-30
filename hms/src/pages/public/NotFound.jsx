import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="text-center">
      <div className="text-8xl font-bold font-display text-blue-100 mb-4">404</div>
      <h1 className="text-2xl font-bold font-display text-slate-800 mb-2">Page Not Found</h1>
      <p className="text-slate-500 mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary px-6 py-3">Go Home</Link>
    </div>
  </div>
);
export default NotFound;
