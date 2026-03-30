import { useUser, SignIn } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

export const ProtectedRoute = ({ children }) => {
  const { isLoaded, isSignedIn } = useUser();
  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" text="Loading..." /></div>;
  if (!isSignedIn) return <Navigate to="/sign-in" replace />;
  return children;
};

export const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" text="Loading..." /></div>;
  const role = user?.publicMetadata?.role;
  if (!role) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="card text-center max-w-md">
        <div className="text-4xl mb-4">🏥</div>
        <h2 className="text-xl font-bold text-slate-800 mb-2 font-display">Role Not Assigned</h2>
        <p className="text-slate-500 text-sm">Your account does not have a role assigned. Please contact the administrator.</p>
        <p className="text-xs text-slate-400 mt-3 bg-slate-50 p-3 rounded-lg">Go to Clerk Dashboard → Users → Public Metadata → Add {"{ \"role\": \"admin\" }"}</p>
      </div>
    </div>
  );
  if (!allowedRoles.includes(role)) return <Navigate to={`/${role}`} replace />;
  return children;
};
