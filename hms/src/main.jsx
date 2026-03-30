import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider, useAuth, useUser } from '@clerk/clerk-react';
import App from './App';
import './index.css';
import { syncUser } from './services/api';

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Sync user to backend on login
const SyncUser = () => {
  const { isSignedIn } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (isSignedIn && user) {
      syncUser().catch(() => {});
    }
  }, [isSignedIn, user]);

  return null;
};

const AppWrapper = () => {
  if (!CLERK_KEY) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4 text-center">
          <div className="text-5xl mb-4">🏥</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>MediCare HMS</h1>
          <p className="text-slate-500 mb-6 text-sm">Clerk Publishable Key missing. Please set VITE_CLERK_PUBLISHABLE_KEY in .env</p>
        </div>
      </div>
    );
  }

  return (
    <ClerkProvider publishableKey={CLERK_KEY}>
      <BrowserRouter>
        <SyncUser />
        <App />
      </BrowserRouter>
    </ClerkProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppWrapper />
  </React.StrictMode>
);
