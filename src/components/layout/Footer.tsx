import React from 'react';
import { Globe, Moon, Sun, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { translations } from '@/src/lib/i18n';
import { RubElHizbMark } from '@/src/components/ui/IslamicArt';
import { VERIFIED_QUOTES } from '@/src/data/mockData';

export function Footer() {
  const {
    navigate,
    openAuth,
    openBookingModal,
    language,
    setLanguage,
    currency,
    setCurrency,
    theme,
    toggleTheme,
  } = useApp();
  const t = translations[language];

  return (
    <footer className="bg-[#04241B] text-[#DCEAE3] border-t border-[#103D30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#144335]">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 text-lg font-bold text-white cursor-pointer"
            >
              <RubElHizbMark className="w-5 h-5 text-[#DFC07A]" />
              <span>Al-Noor Quran Academy</span>
            </button>
            <p className="font-arabic text-xl text-[#DFC07A]" dir="rtl">
              أكاديمية النور للقرآن
            </p>
            <p className="text-sm text-[#A5C0B4] leading-relaxed max-w-sm">
              Dedicated one-on-one Quran and Islamic education connecting families across Pakistan,
              the UK, Gulf, North America, and Europe with qualified male and female tutors.
            </p>
            <div className="pt-2 text-xs text-[#9AB6AA] space-y-1">
              <p className="font-arabic text-base text-[#EAE3CE]" dir="rtl">
                {VERIFIED_QUOTES.bukhari.arabic}
              </p>
              <p>
                “{VERIFIED_QUOTES.bukhari.translation}” ({VERIFIED_QUOTES.bukhari.reference})
              </p>
            </div>
          </div>

          {/* Explore links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Academy</h3>
            <ul className="space-y-2.5 text-sm text-[#A5C0B4]">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  {t.navHome}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  {t.navAbout}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('courses')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  {t.navCourses}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('teachers')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  {t.navTeachers}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('pricing')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  {t.navPricing}
                </button>
              </li>
            </ul>
          </div>

          {/* Portals */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Portals</h3>
            <ul className="space-y-2.5 text-sm text-[#A5C0B4]">
              <li>
                <button type="button" onClick={() => openAuth('student-login')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  Student Login
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openAuth('parent-register')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  Parent Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openAuth('teacher-login')} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  Teacher Login
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openBookingModal({ type: 'trial' })} className="hover:text-[#DFC07A] transition-colors cursor-pointer">
                  Free Trial Assessment
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & preferences */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white">Contact & Preferences</h3>
            <div className="space-y-2 text-sm text-[#A5C0B4]">
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="flex items-center gap-2 hover:text-[#DFC07A] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>admissions@alnoor-academy.example</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="flex items-center gap-2 hover:text-[#DFC07A] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">WhatsApp: +92 300 000 1122 (Sample)</span>
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1E5443] text-xs font-medium text-[#DCEAE3] hover:bg-[#0D382B] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#DFC07A]" />
                <span>{language === 'en' ? 'English / اردو' : 'اردو / English'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrency(currency === 'USD' ? 'PKR' : 'USD')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1E5443] text-xs font-medium text-[#DCEAE3] hover:bg-[#0D382B] transition-colors tabular-nums cursor-pointer"
              >
                <span>Currency: {currency}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1E5443] text-xs font-medium text-[#DCEAE3] hover:bg-[#0D382B] transition-colors cursor-pointer"
              >
                {theme === 'light' ? (
                  <Moon className="w-3.5 h-3.5 text-[#DFC07A]" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-[#DFC07A]" />
                )}
                <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8AA79B]">
          <p>{t.footerCopyright}</p>
          <p>{t.simulationNotice}</p>
        </div>
      </div>
    </footer>
  );
}
