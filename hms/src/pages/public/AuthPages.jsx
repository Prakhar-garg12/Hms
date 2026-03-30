import { SignIn, SignUp } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex flex-col">
    <nav className="px-6 py-4">
      <Link to="/" className="flex items-center gap-1 w-fit">
        <span className="text-xl font-bold font-display text-blue-600">Medi</span>
        <span className="text-xl font-bold font-display text-slate-800">Care</span>
      </Link>
    </nav>
    <div className="flex-1 flex items-center justify-center px-4 py-10">
      {children}
    </div>
  </div>
);

export const SignInPage = () => (
  <AuthLayout>
    <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" afterSignInUrl="/patient" />
  </AuthLayout>
);

export const SignUpPage = () => (
  <AuthLayout>
    <SignUp path="/sign-up" routing="path" signInUrl="/sign-in" afterSignUpUrl="/patient" />
  </AuthLayout>
);
