import React, { useState } from 'react';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/src/hooks/useAppState';
import { translations } from '@/src/lib/i18n';
import type { RoutePath } from '@/src/types';
import { RubElHizbMark } from '@/src/components/ui/IslamicArt';

export function Navbar() {
  const {
    route,
    navigate,
    openAuth,
    openBookingModal,
    language,
    setLanguage,
    theme,
    toggleTheme,
    user,
  } = useApp();
  const t = translations[language];
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: Array<{ label: string; path: RoutePath }> = [
    { label: t.navHome, path: 'home' },
    { label: t.navAbout, path: 'about' },
    { label: t.navCourses, path: 'courses' },
    { label: t.navTeachers, path: 'teachers' },
    { label: t.navPricing, path: 'pricing' },
    { label: t.navContact, path: 'contact' },
  ];

  const handleNav = (path: RoutePath) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7FAF8]/92 dark:bg-[#071410]/92 backdrop-blur-md border-b border-[#DCE7E1] dark:border-[#1B352C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#064E3B] dark:text-[#EAF3EE] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RubElHizbMark className="w-5 h-5 text-[#B78A2E] dark:text-[#DFC07A]" />
          <span>{t.brand}</span>
        </button>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3A5148] dark:text-[#AEC5BA]"
        >
          {navLinks.map((link) => {
            const active = route === link.path;
            return (
              <button
                key={link.path}
                type="button"
                onClick={() => handleNav(link.path)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#064E3B] dark:text-[#DFC07A] font-semibold'
                    : 'hover:text-[#064E3B] dark:hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#065F46] dark:bg-[#DFC07A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Action zone */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="px-4 py-2 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.dashboard}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuth('student-login')}
                className="text-sm font-semibold text-[#1D352C] dark:text-[#D5E6DD] hover:text-[#065F46] dark:hover:text-[#DFC07A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.login}
              </button>
              <button
                type="button"
                onClick={() => openBookingModal({ type: 'trial' })}
                className="px-4 py-2 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookTrial}
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#0E1F19] dark:text-[#EAF3EE] hover:bg-[#ECF4F0] dark:hover:bg-[#152F26] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#DCE7E1] dark:border-[#1B352C] bg-white dark:bg-[#0B1B15]"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const active = route === link.path;
                return (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => handleNav(link.path)}
                    className={`w-full text-start px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#ECF4F0] dark:bg-[#143026] text-[#064E3B] dark:text-[#DFC07A] font-semibold'
                        : 'text-[#2C4239] dark:text-[#BED3C9] hover:bg-[#F3F8F5] dark:hover:bg-[#11261F]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#DCE7E1] dark:border-[#1B352C] flex flex-col gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => handleNav('dashboard')}
                    className="w-full py-2.5 min-h-[44px] rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
                  >
                    {t.dashboard}
                  </button>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openAuth('student-login');
                      }}
                      className="py-2.5 min-h-[44px] rounded-lg border border-[#C9D8D0] dark:border-[#24463A] text-sm font-semibold text-[#173026] dark:text-[#DCECE4] cursor-pointer"
                    >
                      {t.login}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openAuth('student-register');
                      }}
                      className="py-2.5 min-h-[44px] rounded-lg bg-[#ECF4F0] dark:bg-[#17352B] text-sm font-semibold text-[#064E3B] dark:text-[#DFC07A] cursor-pointer"
                    >
                      {t.register}
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBookingModal({ type: 'trial' });
                  }}
                  className="w-full py-2.5 min-h-[44px] rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
                >
                  {t.bookTrial}
                </button>

                <div className="pt-2 flex items-center justify-between text-xs text-[#4C645A] dark:text-[#9BB5AA]">
                  <button
                    type="button"
                    onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md hover:bg-[#ECF4F0] dark:hover:bg-[#143026] font-medium cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md hover:bg-[#ECF4F0] dark:hover:bg-[#143026] font-medium cursor-pointer"
                  >
                    {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                    <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
