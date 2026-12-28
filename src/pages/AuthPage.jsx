import { useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  BrandLogo,
  InformationCard,
  PrimaryButton,
} from '../components/common';
import { cn } from '../utils/cn';

const DEMO_CREDENTIALS = {
  caregiver: {
    name: 'Sarah Miller',
    email: 'sarah.miller@caregiver.app',
    phone: '+91 98765 43210',
    password: 'CareGiver@2026',
    route: '/caregiver/home',
  },
  family: {
    name: 'John Davis',
    email: 'john.davis@family.app',
    phone: '+91 98450 11223',
    password: 'FamilyCare@2026',
    route: '/family/home',
  },
};

/**
 * Demo Login & Sign Up Screen with pre-filled demo credentials.
 */
export function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [role, setRole] = useState('caregiver'); // 'caregiver' | 'family'
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState(DEMO_CREDENTIALS.caregiver.name);
  const [email, setEmail] = useState(DEMO_CREDENTIALS.caregiver.email);
  const [phone, setPhone] = useState(DEMO_CREDENTIALS.caregiver.phone);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.caregiver.password);

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    const creds = DEMO_CREDENTIALS[nextRole];
    setName(creds.name);
    setEmail(creds.email);
    setPhone(creds.phone);
    setPassword(creds.password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(DEMO_CREDENTIALS[role].route);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-[#E5F2FC]/70 via-[#F7FAFD] to-white px-4 pt-12 pb-6">
      <div className="mx-auto flex w-full max-w-sm flex-col">
        {/* Brand Header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <BrandLogo size="lg" className="items-center" />
          <h1 className="mt-5 text-xl font-bold tracking-tight text-[#123D70]">
            {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h1>
          <p className="mt-1 text-xs text-[#64748B]">
            Demo credentials are pre-filled for instant preview.
          </p>
        </div>

        {/* Login / Sign Up Switcher */}
        <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-[16px] border border-[#E2ECF5] bg-white p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={cn(
              'rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
              mode === 'login'
                ? 'bg-[#123D70] text-white shadow-xs'
                : 'text-[#64748B] hover:bg-[#E5F2FC]/60'
            )}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={cn(
              'rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
              mode === 'signup'
                ? 'bg-[#123D70] text-white shadow-xs'
                : 'text-[#64748B] hover:bg-[#E5F2FC]/60'
            )}
          >
            Sign Up
          </button>
        </div>

        {/* Demo Profile Role Selector */}
        <div className="mb-4">
          <span className="mb-1.5 block text-[11px] font-semibold text-[#64748B]">
            Select Demo Role
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleRoleChange('caregiver')}
              className={cn(
                'rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer',
                role === 'caregiver'
                  ? 'border-[#087DBB] bg-[#E5F2FC] text-[#123D70]'
                  : 'border-[#DCE7F2] bg-white text-[#64748B]'
              )}
            >
              Caregiver
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('family')}
              className={cn(
                'rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer',
                role === 'family'
                  ? 'border-[#087DBB] bg-[#E5F2FC] text-[#123D70]'
                  : 'border-[#DCE7F2] bg-white text-[#64748B]'
              )}
            >
              Family
            </button>
          </div>
        </div>

        {/* Form Card */}
        <InformationCard padding="md">
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'signup' && (
              <>
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-[#17324D]">
                    Full Name
                  </label>
                  <div className="relative mt-1">
                    <User
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] py-2.5 pr-3 pl-9 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-phone" className="block text-xs font-semibold text-[#17324D]">
                    Phone Number
                  </label>
                  <div className="relative mt-1">
                    <Phone
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-phone"
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] py-2.5 pr-3 pl-9 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#17324D]">
                Email Address
              </label>
              <div className="relative mt-1">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] py-2.5 pr-3 pl-9 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold text-[#17324D]">
                Password
              </label>
              <div className="relative mt-1">
                <Lock
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] py-2.5 pr-10 pl-9 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <PrimaryButton
              type="submit"
              fullWidth
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              {mode === 'login' ? 'Log In' : 'Create Account'}
            </PrimaryButton>
          </form>
        </InformationCard>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#64748B]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
          <span>Demo mode only — no real authentication required.</span>
        </p>
      </div>
    </div>
  );
}
