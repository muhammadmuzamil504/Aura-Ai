import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Info } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { HERO_IMAGE, VERIFIED_QUOTES } from '@/src/data/mockData';
import { SafeImage } from '@/src/components/ui/IslamicArt';
import type { AuthMode, UserRole } from '@/src/types';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name'),
    email: z.string().email('Enter a valid email address'),
    country: z.string().min(2, 'Select or enter your country'),
    childCount: z.string().optional(),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const forgotSchema = z.object({
  email: z.string().email('Enter your registered email address'),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type ForgotValues = z.infer<typeof forgotSchema>;

const MODE_META: Record<AuthMode, { title: string; subtitle: string; role?: UserRole }> = {
  'student-login': {
    title: 'Student Login',
    subtitle: 'Access your enrolled courses, upcoming classes, and Tajweed progress notes.',
    role: 'student',
  },
  'student-register': {
    title: 'Student Registration',
    subtitle: 'Create a local demo student account to preview the learning dashboard.',
    role: 'student',
  },
  'parent-register': {
    title: 'Parent Registration',
    subtitle: 'Monitor your children’s schedules, attendance records, and teacher notes.',
    role: 'parent',
  },
  'teacher-login': {
    title: 'Teacher Login',
    subtitle: 'Sign in to manage assigned students, daily attendance, and lesson logs.',
    role: 'teacher',
  },
  'forgot-password': {
    title: 'Reset Password',
    subtitle: 'Simulated reset flow — enter your email to preview the confirmation screen.',
  },
};

export function AuthPage() {
  const { authMode, openAuth, loginDemo, switchDashboardRole, pushToast } = useApp();
  const [showPass, setShowPass] = useState(false);
  const [resetSent, setResetSent] = useState<string | null>(null);

  const meta = MODE_META[authMode];
  const isLogin = authMode === 'student-login' || authMode === 'teacher-login';
  const isRegister = authMode === 'student-register' || authMode === 'parent-register';

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      country: 'Pakistan',
      childCount: '2',
      password: '',
      confirmPassword: '',
    },
  });

  const forgotForm = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onLogin = async (values: LoginValues) => {
    await new Promise((r) => setTimeout(r, 350));
    const role: UserRole = authMode === 'teacher-login' ? 'teacher' : 'student';
    const displayName =
      role === 'teacher'
        ? 'Qari Tariq Mehmood'
        : values.email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    loginDemo({
      id: `demo-${Date.now()}`,
      name: displayName,
      email: values.email,
      role,
      country: 'Pakistan',
      timezone: 'PKT (UTC+5)',
      joinedDate: 'December 2026',
    });
  };

  const onRegister = async (values: RegisterValues) => {
    await new Promise((r) => setTimeout(r, 400));
    const role: UserRole = authMode === 'parent-register' ? 'parent' : 'student';
    loginDemo({
      id: `demo-${Date.now()}`,
      name: values.fullName,
      email: values.email,
      role,
      country: values.country,
      timezone: values.country === 'Pakistan' ? 'PKT (UTC+5)' : 'GMT / UTC',
      joinedDate: 'December 2026',
    });
  };

  const onForgot = async (values: ForgotValues) => {
    await new Promise((r) => setTimeout(r, 350));
    setResetSent(values.email);
    pushToast({
      title: 'Reset flow simulated',
      description: `No real email was sent to ${values.email}.`,
      variant: 'info',
    });
  };

  const tabs: Array<{ id: AuthMode; label: string }> = [
    { id: 'student-login', label: 'Student Login' },
    { id: 'student-register', label: 'Student Signup' },
    { id: 'parent-register', label: 'Parent Signup' },
    { id: 'teacher-login', label: 'Teacher Login' },
  ];

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410] min-h-[82vh] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#DCE7E1] dark:border-[#1F3D33] bg-white dark:bg-[#0D201A] shadow-sm">
          {/* Left Visual Column */}
          <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 text-white overflow-hidden">
            <SafeImage
              src={HERO_IMAGE}
              alt="Peaceful Quran study corner"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackMotif="dome"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031F17]/92 via-[#04392C]/78 to-[#04392C]/65" />

            <div className="relative z-10 space-y-2">
              <p className="text-xs font-semibold text-[#DFC07A]">Al-Noor Learning Portal</p>
              <h2 className="text-2xl font-bold leading-snug">
                One peaceful space for students, parents, and teachers
              </h2>
            </div>

            <div className="relative z-10 space-y-4">
              <p className="font-arabic text-2xl text-[#F7F1DF]" dir="rtl">
                {VERIFIED_QUOTES.taha.arabic}
              </p>
              <p className="text-xs text-[#D5E9E0]">
                “{VERIFIED_QUOTES.taha.translation}” · {VERIFIED_QUOTES.taha.reference}
              </p>

              <div className="pt-4 border-t border-white/20 space-y-2">
                <p className="text-xs font-semibold text-[#DFC07A]">Instant demo dashboard access</p>
                <div className="flex flex-wrap gap-2">
                  {(['student', 'parent', 'teacher'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => switchDashboardRole(r)}
                      className="px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-xs font-semibold capitalize transition-colors cursor-pointer"
                    >
                      {r} Portal
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#112720]">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setResetSent(null);
                    openAuth(tab.id);
                  }}
                  className={`flex-1 min-w-[115px] px-2.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    authMode === tab.id
                      ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                      : 'text-[#445C52] dark:text-[#A4BEB2] hover:text-[#064E3B] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                {meta.title}
              </h1>
              <p className="text-sm text-[#4C645A] dark:text-[#9BB5AA] mt-1.5">
                {meta.subtitle}
              </p>
            </div>

            {/* Honest Mock Auth Notice */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F1F7F4] dark:bg-[#122921] border border-[#D4E4DC] dark:border-[#1E3F34] text-xs text-[#375147] dark:text-[#B9CFC5]">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#065F46] dark:text-[#DFC07A]" />
              <span>
                Simulated authentication only: do not enter real passwords. Submitting stores a
                local demo session in your browser for exploring the dashboards.
              </span>
            </div>

            {/* Login Form */}
            {isLogin && (
              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4" noValidate>
                <div>
                  <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...loginForm.register('email')}
                    placeholder={
                      authMode === 'teacher-login'
                        ? 'tariq.teacher@example.com'
                        : 'hamza.student@example.com'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-[#233830] dark:text-[#CBE0D6]">
                      Demo Password
                    </label>
                    <button
                      type="button"
                      onClick={() => openAuth('forgot-password')}
                      className="text-xs font-medium text-[#065F46] dark:text-[#DFC07A] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      {...loginForm.register('password')}
                      placeholder="At least 6 characters"
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B7268] dark:text-[#96B0A4] cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
                >
                  <span>{loginForm.formState.isSubmitting ? 'Signing in...' : 'Sign In (Demo)'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Register Form */}
            {isRegister && (
              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Full Name
                    </label>
                    <input
                      {...registerForm.register('fullName')}
                      placeholder={authMode === 'parent-register' ? 'Salman Malik' : 'Hamza Tariq'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    />
                    {registerForm.formState.errors.fullName && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {registerForm.formState.errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Country
                    </label>
                    <select
                      {...registerForm.register('country')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    >
                      <option>Pakistan</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Arab Emirates</option>
                      <option>Saudi Arabia</option>
                      <option>Australia</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...registerForm.register('email')}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    />
                    {registerForm.formState.errors.email && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {registerForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  {authMode === 'parent-register' && (
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Number of Children
                      </label>
                      <select
                        {...registerForm.register('childCount')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      >
                        <option value="1">1 child</option>
                        <option value="2">2 children</option>
                        <option value="3">3 children</option>
                        <option value="4+">4 or more</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Demo Password
                    </label>
                    <input
                      type="password"
                      {...registerForm.register('password')}
                      placeholder="Min 6 characters"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    />
                    {registerForm.formState.errors.password && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {registerForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      {...registerForm.register('confirmPassword')}
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    />
                    {registerForm.formState.errors.confirmPassword && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {registerForm.formState.errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={registerForm.formState.isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
                >
                  <span>
                    {registerForm.formState.isSubmitting
                      ? 'Creating demo account...'
                      : authMode === 'parent-register'
                      ? 'Create Parent Account (Demo)'
                      : 'Create Student Account (Demo)'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Forgot Password */}
            {authMode === 'forgot-password' && (
              <div className="space-y-4">
                {resetSent ? (
                  <div className="p-6 rounded-xl bg-[#F1F7F4] dark:bg-[#122921] border border-[#CFE0D7] dark:border-[#204136] text-center space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-[#065F46] dark:text-emerald-400 mx-auto" />
                    <h2 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
                      Reset Request Simulated
                    </h2>
                    <p className="text-sm text-[#425A50] dark:text-[#AEC5BA]">
                      If this were a live backend, a password reset link would be sent to{' '}
                      <span className="font-semibold text-[#072119] dark:text-white">{resetSent}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => openAuth('student-login')}
                      className="text-sm font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline cursor-pointer"
                    >
                      Back to Login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={forgotForm.handleSubmit(onForgot)} className="space-y-4" noValidate>
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Registered Email
                      </label>
                      <input
                        type="email"
                        {...forgotForm.register('email')}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      />
                      {forgotForm.formState.errors.email && (
                        <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {forgotForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      Send Reset Link (Simulated)
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('student-login')}
                      className="w-full text-xs font-semibold text-[#4C645A] dark:text-[#9BB5AA] hover:text-[#065F46] cursor-pointer"
                    >
                      Return to Student Login
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Mobile instant portal buttons */}
            <div className="pt-4 border-t border-[#E6EFEA] dark:border-[#1B352C] flex flex-wrap items-center justify-between gap-3 lg:hidden">
              <span className="text-xs font-medium text-[#546B61] dark:text-[#96B0A4]">
                Quick demo portals:
              </span>
              <div className="flex flex-wrap gap-2">
                {(['student', 'parent', 'teacher'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => switchDashboardRole(r)}
                    className="px-3 py-1.5 rounded-md bg-[#ECF4F0] dark:bg-[#143026] text-xs font-semibold capitalize text-[#064E3B] dark:text-[#DFC07A] cursor-pointer"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
