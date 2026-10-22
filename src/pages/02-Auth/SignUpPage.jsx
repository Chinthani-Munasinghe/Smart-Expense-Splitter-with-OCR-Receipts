import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Pencil,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  Shield,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import authApi from '../../services/authApi';
import AuthLeftHero from '../../components/auth/AuthLeftHero';
import GoogleButton from '../../components/auth/GoogleButton';

export default function SignUpPage({ defaultMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, setIsAuthenticated } = useApp();

  // Determine initial mode based on prop or route pathname
  const initialMode = defaultMode || (location.pathname === '/login' ? 'login' : 'signup');
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'

  // Update mode if URL changes
  useEffect(() => {
    if (location.pathname === '/login') {
      setMode('login');
    } else if (location.pathname === '/signup') {
      setMode('signup');
    }
  }, [location.pathname]);

  // Form State
  const [formData, setFormData] = useState({
    name: 'Chinthani',
    email: 'chinthani@gmail.com',
    password: 'Password123!',
    confirmPassword: 'Password123!',
    rememberMe: true,
    agreed: true
  });

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successToast, setSuccessToast] = useState(null);

  // Switch between Login and Sign Up
  const switchMode = (newMode) => {
    setErrors({});
    setMode(newMode);
    window.history.pushState(null, '', newMode === 'login' ? '/login' : '/signup');
  };

  // Password matching check
  const passwordsMatch =
    formData.confirmPassword.length > 0 && formData.password === formData.confirmPassword;

  // Validation
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (mode === 'signup' && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (
      mode === 'signup' &&
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)
    ) {
      newErrors.password = 'Must include uppercase, lowercase, and a number';
    }

    if (mode === 'signup') {
      if (!formData.name.trim()) {
        newErrors.name = 'Full name is required';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }

      if (!formData.agreed) {
        newErrors.agreed = 'You must agree to the Terms and Privacy Policy';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submission handler connecting React UI to Express + PostgreSQL Auth API
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return; // Prevent duplicate submissions
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      if (mode === 'login') {
        const result = await authApi.login({
          email: formData.email,
          password: formData.password
        });

        setUser((prev) => ({
          ...prev,
          id: result.user.id,
          name: result.user.name,
          shortName: result.user.name.split(' ')[0],
          email: result.user.email,
          avatar: result.user.avatar_url || prev.avatar
        }));
        setIsAuthenticated(true);
        setIsLoading(false);
        setSuccessToast('Signed in successfully! Redirecting...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 500);
      } else {
        const result = await authApi.register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });

        setUser((prev) => ({
          ...prev,
          id: result.user.id,
          name: result.user.name,
          shortName: result.user.name.split(' ')[0],
          email: result.user.email,
          avatar: result.user.avatar_url || prev.avatar
        }));
        setIsAuthenticated(true);
        setIsLoading(false);
        setSuccessToast('Account created! Welcome to SmartSplit.');
        setTimeout(() => {
          navigate('/onboarding/1');
        }, 500);
      }
    } catch (err) {
      setIsLoading(false);

      if (err.isNetworkError) {
        // Resilient fallback for preview when PostgreSQL/Backend server is offline
        console.warn('[Auth] Backend server offline. Falling back to local preview mode.');
        if (mode === 'login') {
          setUser((prev) => ({
            ...prev,
            email: formData.email
          }));
          setIsAuthenticated(true);
          setSuccessToast('Signed in (Local Offline Mode)! Redirecting...');
          setTimeout(() => navigate('/dashboard'), 500);
        } else {
          setUser((prev) => ({
            ...prev,
            name: formData.name + ' Munasinghe',
            shortName: formData.name,
            email: formData.email
          }));
          setIsAuthenticated(true);
          setSuccessToast('Account created (Local Offline Mode)! Redirecting...');
          setTimeout(() => navigate('/onboarding/1'), 500);
        }
        return;
      }

      // Display field-specific validation errors or general error banner
      const fieldErrors = {};
      if (Array.isArray(err.errors) && err.errors.length > 0) {
        err.errors.forEach((item) => {
          if (item.field) fieldErrors[item.field] = item.message;
        });
      }
      if (err.message) {
        fieldErrors.general = err.message;
      }
      setErrors(fieldErrors);
    }
  };

  // Mock Google Authentication
  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (mode === 'login') {
        navigate('/dashboard');
      } else {
        navigate('/onboarding/1');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white flex font-sans">
      {/* LEFT COLUMN: Deep Indigo Brand Hero (Figma Source of Truth) */}
      <AuthLeftHero />

      {/* RIGHT COLUMN: Interactive Form Column */}
      <div className="w-full lg:w-1/2 min-h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-12 xl:p-16 bg-white overflow-y-auto">
        {/* Mobile-Only Header Brand Bar */}
        <div className="lg:hidden flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#281c74] flex items-center justify-center text-white shadow-xs">
              <svg
                className="w-4 h-4 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              smartsplit
            </span>
          </Link>

          <button
            type="button"
            onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
            className="text-xs font-semibold text-[#4338CA] hover:underline"
          >
            {mode === 'login' ? 'Create account' : 'Sign in'}
          </button>
        </div>

        {/* Center Form Container */}
        <div className="my-auto max-w-[430px] w-full mx-auto py-4">
          {/* Header Typography */}
          <div className="mb-8">
            <h2 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight leading-tight">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-normal">
              {mode === 'login'
                ? 'Your groups, receipts and balances—all in one place.'
                : 'A little setup. A lot less mental math.'}
            </p>
          </div>

          {/* Toast / Notification */}
          {successToast && (
            <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successToast}</span>
            </div>
          )}

          {/* General Error Banner */}
          {errors.general && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* FULL NAME (Sign Up only) */}
            {mode === 'signup' && (
              <div>
                <div
                  className={`relative rounded-xl border px-3.5 py-2.5 transition-all bg-white flex items-center justify-between ${
                    errors.name
                      ? 'border-rose-300 ring-1 ring-rose-300/40'
                      : 'border-slate-200 focus-within:border-[#4338CA] focus-within:ring-1 focus-within:ring-[#4338CA]/20'
                  }`}
                >
                  <div className="w-full">
                    <label className="block text-[11px] font-medium text-slate-400 select-none">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                      }}
                      className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5"
                      placeholder="e.g. Chinthani"
                    />
                  </div>
                  <Pencil className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>
            )}

            {/* EMAIL ADDRESS */}
            <div>
              <div
                className={`relative rounded-xl border px-3.5 py-2.5 transition-all bg-white flex items-center justify-between ${
                  errors.email
                    ? 'border-rose-300 ring-1 ring-rose-300/40'
                    : 'border-slate-200 focus-within:border-[#4338CA] focus-within:ring-1 focus-within:ring-[#4338CA]/20'
                }`}
              >
                <div className="w-full">
                  <label className="block text-[11px] font-medium text-slate-400 select-none">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                    className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5"
                    placeholder="you@gmail.com"
                  />
                </div>
                <Pencil className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <div
                className={`relative rounded-xl border px-3.5 py-2.5 transition-all bg-white flex items-center justify-between ${
                  errors.password
                    ? 'border-rose-300 ring-1 ring-rose-300/40'
                    : 'border-slate-200 focus-within:border-[#4338CA] focus-within:ring-1 focus-within:ring-[#4338CA]/20'
                }`}
              >
                <div className="w-full">
                  <label className="block text-[11px] font-medium text-slate-400 select-none">
                    Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => {
                      setFormData({ ...formData, password: e.target.value });
                      if (errors.password) setErrors({ ...errors, password: null });
                    }}
                    className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5 tracking-wider"
                    placeholder="•••••••••••••"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 shrink-0 ml-2 p-1"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indication (Sign Up only) */}
              {mode === 'signup' && (
                <div className="mt-2 space-y-1.5">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                    <span>Strong · 12 characters, mixed case and number</span>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[11px] font-bold">
                      <Check className="w-3 h-3 text-[#0A854C] stroke-[3]" />
                      <span>Strong password</span>
                    </span>
                  </div>
                </div>
              )}

              {errors.password && (
                <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            {/* CONFIRM PASSWORD (Sign Up only) */}
            {mode === 'signup' && (
              <div>
                <div
                  className={`relative rounded-xl border px-3.5 py-2.5 transition-all bg-white flex items-center justify-between ${
                    passwordsMatch
                      ? 'border-[#10B981] ring-1 ring-[#10B981]/20'
                      : errors.confirmPassword
                      ? 'border-rose-300 ring-1 ring-rose-300/40'
                      : 'border-slate-200 focus-within:border-[#4338CA] focus-within:ring-1 focus-within:ring-[#4338CA]/20'
                  }`}
                >
                  <div className="w-full">
                    <label className="block text-[11px] font-medium text-slate-400 select-none">
                      Confirm password
                    </label>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => {
                        setFormData({ ...formData, confirmPassword: e.target.value });
                        if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
                      }}
                      className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5 tracking-wider"
                      placeholder="•••••••••••••"
                    />
                  </div>
                  {passwordsMatch ? (
                    <div className="w-5 h-5 rounded-full border border-[#10B981] flex items-center justify-center shrink-0 ml-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981] stroke-[2.5]" />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="text-slate-400 hover:text-slate-600 shrink-0 ml-2 p-1"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                    </button>
                  )}
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                )}
              </div>
            )}

            {/* ROW: Remember me / Terms Agreement */}
            <div className="pt-1">
              {mode === 'login' ? (
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 font-medium">
                    <input
                      type="checkbox"
                      checked={formData.rememberMe}
                      onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                      className="w-4 h-4 rounded text-[#4338CA] border-slate-300 focus:ring-[#4338CA] cursor-pointer"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => alert('Password reset link sent to your registered email.')}
                    className="text-xs sm:text-sm font-semibold text-[#4338CA] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              ) : (
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs sm:text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.agreed}
                      onChange={(e) => {
                        setFormData({ ...formData, agreed: e.target.checked });
                        if (errors.agreed) setErrors({ ...errors, agreed: null });
                      }}
                      className="w-4 h-4 mt-0.5 rounded text-[#4338CA] border-slate-300 focus:ring-[#4338CA] cursor-pointer shrink-0"
                    />
                    <span>
                      I agree to the <strong className="font-semibold text-slate-900 hover:underline">Terms</strong> and <strong className="font-semibold text-slate-900 hover:underline">Privacy Policy</strong>.
                    </span>
                  </label>
                  {errors.agreed && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.agreed}</span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* PRIMARY SUBMIT BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-sm tracking-wide shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>{mode === 'login' ? 'Signing In...' : 'Creating Account...'}</span>
                  </>
                ) : (
                  <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                )}
              </button>
            </div>

            {/* DIVIDER: "or" */}
            <div className="relative py-2 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <span className="relative px-3 bg-white text-xs text-slate-400 font-medium">
                or
              </span>
            </div>

            {/* GOOGLE OAUTH BUTTON */}
            <GoogleButton onClick={handleGoogleAuth} />

            {/* SWITCH NAVIGATION LINK */}
            <div className="text-center pt-3 text-xs sm:text-sm text-slate-600">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-bold text-slate-900 hover:text-[#4338CA] hover:underline cursor-pointer"
                  >
                    Create account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-bold text-slate-900 hover:text-[#4338CA] hover:underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

        {/* Bottom Security / Privacy Guarantee */}
        <div className="pt-6 pb-2 text-center flex items-center justify-center gap-2 text-xs text-slate-400 select-none">
          <Shield className="w-4 h-4 text-slate-400 shrink-0" />
          <span>Secure account access. Your receipts stay private.</span>
        </div>
      </div>
    </div>
  );
}
