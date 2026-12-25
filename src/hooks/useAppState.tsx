import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  RoutePath,
  AuthMode,
  UserRole,
  Language,
  Currency,
  ThemeMode,
  DemoUser,
  ToastMessage,
  EnrollmentRecord,
  NotificationItem,
} from '@/src/types';
import { INITIAL_NOTIFICATIONS } from '@/src/data/mockData';

interface BookingModalState {
  open: boolean;
  type: 'trial' | 'course' | 'teacher' | 'plan';
  preselectedName?: string;
  preselectedId?: string;
}

interface AppContextValue {
  route: RoutePath;
  navigate: (next: RoutePath) => void;
  authMode: AuthMode;
  openAuth: (mode: AuthMode) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  user: DemoUser | null;
  loginDemo: (user: DemoUser) => void;
  logoutDemo: () => void;
  switchDashboardRole: (role: UserRole) => void;
  bookingModal: BookingModalState;
  openBookingModal: (state: Omit<BookingModalState, 'open'>) => void;
  closeBookingModal: () => void;
  enrollments: EnrollmentRecord[];
  addEnrollment: (rec: Omit<EnrollmentRecord, 'id' | 'submittedAt'>) => void;
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_DEMO_USERS: Record<UserRole, DemoUser> = {
  student: {
    id: 'demo-student',
    name: 'Hamza Tariq',
    email: 'hamza.student@example.com',
    role: 'student',
    country: 'Pakistan',
    timezone: 'PKT (UTC+5)',
    joinedDate: 'September 2026',
  },
  parent: {
    id: 'demo-parent',
    name: 'Salman Malik',
    email: 'salman.parent@example.com',
    role: 'parent',
    country: 'Pakistan',
    timezone: 'PKT (UTC+5)',
    joinedDate: 'August 2026',
  },
  teacher: {
    id: 'demo-teacher',
    name: 'Qari Tariq Mehmood',
    email: 'tariq.teacher@example.com',
    role: 'teacher',
    country: 'Pakistan',
    timezone: 'PKT (UTC+5)',
    joinedDate: 'January 2024',
  },
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RoutePath>('home');
  const [authMode, setAuthMode] = useState<AuthMode>('student-login');
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('alnoor-lang') : null;
    return saved === 'ur' ? 'ur' : 'en';
  });
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('alnoor-curr') : null;
    return saved === 'PKR' ? 'PKR' : 'USD';
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('alnoor-theme') : null;
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem('alnoor-user') : null;
      return saved ? (JSON.parse(saved) as DemoUser) : null;
    } catch {
      return null;
    }
  });
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem('alnoor-enrollments') : null;
      return saved ? (JSON.parse(saved) as EnrollmentRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    open: false,
    type: 'trial',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('alnoor-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    window.localStorage.setItem('alnoor-lang', language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem('alnoor-curr', currency);
  }, [currency]);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('alnoor-user', JSON.stringify(user));
    } else {
      window.localStorage.removeItem('alnoor-user');
    }
  }, [user]);

  useEffect(() => {
    window.localStorage.setItem('alnoor-enrollments', JSON.stringify(enrollments));
  }, [enrollments]);

  const navigate = useCallback((next: RoutePath) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuth = useCallback((mode: AuthMode) => {
    setAuthMode(mode);
    setRoute('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), []);
  const setCurrency = useCallback((curr: Currency) => setCurrencyState(curr), []);
  const toggleTheme = useCallback(() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')), []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const loginDemo = useCallback(
    (nextUser: DemoUser) => {
      setUser(nextUser);
      setRoute('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      pushToast({
        title: `Welcome, ${nextUser.name}`,
        description: `Signed in to the ${nextUser.role} portal (demo session).`,
        variant: 'success',
      });
    },
    [pushToast]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    setRoute('home');
    pushToast({
      title: 'Signed out',
      description: 'Your local demo session has ended.',
      variant: 'info',
    });
  }, [pushToast]);

  const switchDashboardRole = useCallback(
    (role: UserRole) => {
      setUser(DEFAULT_DEMO_USERS[role]);
      setRoute('dashboard');
      pushToast({
        title: `Switched to ${role} dashboard`,
        description: 'Viewing sample local data for this role.',
        variant: 'info',
      });
    },
    [pushToast]
  );

  const openBookingModal = useCallback((state: Omit<BookingModalState, 'open'>) => {
    setBookingModal({ ...state, open: true });
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModal((prev) => ({ ...prev, open: false }));
  }, []);

  const addEnrollment = useCallback(
    (rec: Omit<EnrollmentRecord, 'id' | 'submittedAt'>) => {
      const next: EnrollmentRecord = {
        ...rec,
        id: `enr-${Date.now()}`,
        submittedAt: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setEnrollments((prev) => [next, ...prev]);
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          title: `Request recorded: ${rec.itemName}`,
          detail: rec.detail,
          time: 'Just now',
          read: false,
          type: 'account',
        },
        ...prev,
      ]);
    },
    []
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        authMode,
        openAuth,
        language,
        setLanguage,
        currency,
        setCurrency,
        theme,
        toggleTheme,
        user,
        loginDemo,
        logoutDemo,
        switchDashboardRole,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        enrollments,
        addEnrollment,
        notifications,
        markAllNotificationsRead,
        markNotificationRead,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
