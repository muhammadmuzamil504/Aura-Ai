import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  Users,
  X,
  Globe,
} from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { RubElHizbMark } from '@/src/components/ui/IslamicArt';
import { getInitials } from '@/src/lib/format';
import type { UserRole } from '@/src/types';
import { StudentDashboard } from '@/src/components/dashboard/StudentDashboard';
import { ParentDashboard } from '@/src/components/dashboard/ParentDashboard';
import { TeacherDashboard } from '@/src/components/dashboard/TeacherDashboard';

export function DashboardShell() {
  const {
    user,
    switchDashboardRole,
    logoutDemo,
    navigate,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    theme,
    toggleTheme,
    language,
    setLanguage,
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const currentRole: UserRole = user?.role ?? 'student';
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    setActiveTab('overview');
  }, [currentRole]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navConfig: Record<UserRole, Array<{ id: string; label: string; icon: React.ElementType }>> = {
    student: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'courses', label: 'Enrolled Courses', icon: BookOpen },
      { id: 'schedule', label: 'Class Schedule', icon: Calendar },
      { id: 'progress', label: 'Progress & Lessons', icon: ClipboardCheck },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
    parent: [
      { id: 'overview', label: 'Children Overview', icon: LayoutDashboard },
      { id: 'schedules', label: 'Schedules & Attendance', icon: Calendar },
      { id: 'teachers', label: 'Teacher Details', icon: Users },
      { id: 'billing', label: 'Subscription Info', icon: CreditCard },
    ],
    teacher: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'students', label: 'Assigned Students', icon: Users },
      { id: 'attendance', label: 'Attendance Manager', icon: ClipboardCheck },
      { id: 'lessons', label: 'Lesson Manager', icon: BookOpen },
    ],
  };

  const items = navConfig[currentRole];
  const displayName = user?.name ?? 'Demo User';

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#04241B] text-[#DCEAE3]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#113D30]">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 text-base font-bold text-white cursor-pointer"
        >
          <RubElHizbMark className="w-5 h-5 text-[#DFC07A]" />
          <span>Al-Noor</span>
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-[#A5C0B4] hover:text-white cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Role Switcher inside sidebar */}
      <div className="px-4 py-4 border-b border-[#113D30]">
        <p className="text-[11px] font-medium text-[#8AA79B] mb-2">Portal view (demo)</p>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#083528]">
          {(['student', 'parent', 'teacher'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                switchDashboardRole(r);
                setSidebarOpen(false);
              }}
              className={`py-1.5 rounded-md text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                currentRole === r
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#A5C0B4] hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Dashboard navigation">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B4B39] text-[#DFC07A] font-semibold'
                  : 'text-[#B5CDC2] hover:bg-[#083428] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#113D30] space-y-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-[#194E3E] text-xs font-medium text-[#DCEAE3] hover:bg-[#0A382B] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#DFC07A]" />
            <span>{language === 'en' ? 'اردو' : 'EN'}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-[#194E3E] text-xs font-medium text-[#DCEAE3] hover:bg-[#0A382B] cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="w-3.5 h-3.5 text-[#DFC07A]" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-[#DFC07A]" />
            )}
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#B5CDC2] hover:bg-[#083428] hover:text-white transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Back to Website</span>
        </button>

        <button
          type="button"
          onClick={logoutDemo}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#E5A7A7] hover:bg-[#3A1C1C]/40 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F8F5] dark:bg-[#06120E] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-black/55"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] h-full shadow-2xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Dashboard Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/92 dark:bg-[#0B1B15]/92 backdrop-blur-md border-b border-[#DCE7E1] dark:border-[#1B352C] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#0E1F19] dark:text-[#EAF3EE] hover:bg-[#ECF4F0] dark:hover:bg-[#143026] cursor-pointer"
              aria-label="Open dashboard menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4] capitalize truncate">
                {currentRole} Portal · Sample local data
              </p>
              <h1 className="text-sm sm:text-base font-bold text-[#072119] dark:text-[#F0F7F3] truncate">
                {items.find((i) => i.id === activeTab)?.label ?? 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Notifications dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((p) => !p)}
                aria-label="Notifications"
                className="relative p-2 rounded-lg text-[#365045] dark:text-[#BFD4CA] hover:bg-[#ECF4F0] dark:hover:bg-[#152F26] transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#065F46] dark:bg-[#DFC07A] text-white dark:text-[#04241B] text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-xl shadow-xl overflow-hidden z-40">
                  <div className="px-4 py-3 border-b border-[#E6EFEA] dark:border-[#1B352C] flex items-center justify-between">
                    <span className="text-xs font-bold text-[#072119] dark:text-[#F0F7F3]">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#EEF4F0] dark:divide-[#183028]">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className={`w-full text-left p-4 transition-colors cursor-pointer ${
                          n.read
                            ? 'bg-transparent hover:bg-[#F7FAF8] dark:hover:bg-[#11261F]'
                            : 'bg-[#F2F8F5] dark:bg-[#112A22]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#072119] dark:text-[#EAF3EE]">
                          {n.title}
                        </p>
                        <p className="text-xs text-[#4C645A] dark:text-[#9CB7AB] mt-0.5 leading-relaxed">
                          {n.detail}
                        </p>
                        <p className="text-[11px] text-[#6B8278] dark:text-[#7E9B8F] mt-1 tabular-nums">
                          {n.time}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile menu */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-[#ECF4F0] dark:hover:bg-[#152F26] transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-emerald-gradient text-white text-xs font-bold flex items-center justify-center">
                  {getInitials(displayName)}
                </span>
                <span className="hidden sm:block text-xs font-semibold text-[#0E1F19] dark:text-[#EAF3EE] max-w-[120px] truncate">
                  {displayName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#546B61] dark:text-[#96B0A4]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-xl shadow-xl p-1.5 z-40">
                  <div className="px-3 py-2 border-b border-[#E6EFEA] dark:border-[#1B352C] mb-1">
                    <p className="text-xs font-bold text-[#072119] dark:text-[#F0F7F3] truncate">
                      {displayName}
                    </p>
                    <p className="text-[11px] text-[#546B61] dark:text-[#96B0A4] truncate">
                      {user?.email ?? 'demo@example.com'}
                    </p>
                  </div>
                  {(['student', 'parent', 'teacher'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        switchDashboardRole(r);
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-[#2A4238] dark:text-[#C5DAD0] hover:bg-[#ECF4F0] dark:hover:bg-[#153127] capitalize cursor-pointer"
                    >
                      Switch to {r} view
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={logoutDemo}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 mt-1 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Active Dashboard Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentRole === 'student' && <StudentDashboard activeTab={activeTab} setActiveTab={setActiveTab} />}
          {currentRole === 'parent' && <ParentDashboard activeTab={activeTab} />}
          {currentRole === 'teacher' && <TeacherDashboard activeTab={activeTab} />}
        </main>
      </div>
    </div>
  );
}
