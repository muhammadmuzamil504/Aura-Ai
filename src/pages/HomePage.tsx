import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { translations } from '@/src/lib/i18n';
import {
  COURSES,
  FAQS,
  HERO_IMAGE,
  PRICING_PLANS,
  TEACHERS,
  TESTIMONIALS,
  VERIFIED_QUOTES,
} from '@/src/data/mockData';
import { formatPrice, getInitials } from '@/src/lib/format';
import { IslamicCourseVisual, SafeImage } from '@/src/components/ui/IslamicArt';
import { FaqAccordion } from '@/src/components/ui/FaqAccordion';

export function HomePage() {
  const {
    navigate,
    openBookingModal,
    openAuth,
    language,
    setLanguage,
    currency,
    setCurrency,
    theme,
    toggleTheme,
  } = useApp();
  const t = translations[language];

  const featuredCourses = COURSES.filter((c) => c.featured);
  const featuredTeachers = TEACHERS.slice(0, 3);

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <div className="space-y-1.5">
                <p
                  className="font-arabic text-2xl sm:text-[28px] text-[#065F46] dark:text-[#DFC07A] leading-snug"
                  dir="rtl"
                >
                  {VERIFIED_QUOTES.bismillah.arabic}
                </p>
                <p className="text-xs font-medium text-[#52695F] dark:text-[#96B0A4]">
                  Online Quran Academy · Pakistan &amp; Worldwide
                </p>
              </div>

              <h1 className="text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#072119] dark:text-[#F0F7F3]">
                {t.heroHeading}
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#3B5249] dark:text-[#B4CABE] max-w-[60ch]">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal({ type: 'trial' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <span>{t.bookTrial}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#BDD0C6] dark:border-[#24493C] bg-white dark:bg-[#0D211B] text-[#083D2F] dark:text-[#E5F2EC] text-sm font-semibold hover:bg-[#ECF4F0] dark:hover:bg-[#132E25] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.exploreCourses}
                </button>
              </div>

              <p className="text-xs text-[#546B61] dark:text-[#91AC9F] pt-1">
                {t.heroTrustNote}
              </p>
            </motion.div>

            {/* Right Visual Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full"
            >
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-[#CFE0D7] dark:border-[#204136] shadow-md">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Sunlit study desk with an emerald and gold bound Quran resting on a carved walnut rehal stand beside a geometric mashrabiya window"
                  className="w-full h-full object-cover"
                  fallbackMotif="rosette"
                  fallbackLabel="أكاديمية النور"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#031B14]/88 via-[#031B14]/45 to-transparent p-6 sm:p-7">
                  <p className="font-arabic text-2xl sm:text-[26px] text-[#FBF6E9]" dir="rtl">
                    {VERIFIED_QUOTES.muzzammil.arabic}
                  </p>
                  <p className="text-xs sm:text-sm text-[#E2EDE7] mt-1">
                    “{VERIFIED_QUOTES.muzzammil.translation}” · {VERIFIED_QUOTES.muzzammil.reference}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-column Strip below the split */}
          <div className="mt-10 pt-8 border-t border-[#DCE7E1] dark:border-[#1B352C] grid grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            <div>
              <p className="text-2xl font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                1-on-1
              </p>
              <p className="text-sm font-medium text-[#1A3128] dark:text-[#E1EEE7] mt-0.5">
                Live personal instruction
              </p>
              <p className="text-xs text-[#5B7268] dark:text-[#92AD9F] mt-1">
                Individual attention for kids, teens, and adults
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                8 Tracks
              </p>
              <p className="text-sm font-medium text-[#1A3128] dark:text-[#E1EEE7] mt-0.5">
                Structured curriculum
              </p>
              <p className="text-xs text-[#5B7268] dark:text-[#92AD9F] mt-1">
                Qaida, Nazra, Tajweed, Hifz, Translation &amp; Tafseer
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                Ages 3–40+
              </p>
              <p className="text-sm font-medium text-[#1A3128] dark:text-[#E1EEE7] mt-0.5">
                Family-ready schedules
              </p>
              <p className="text-xs text-[#5B7268] dark:text-[#92AD9F] mt-1">
                Male &amp; female teachers across PKT, GMT, GST &amp; EST
              </p>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#52695F] dark:text-[#96B0A4]">
                Display preferences
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D211B] text-xs font-medium text-[#1A3128] dark:text-[#DDECE4] hover:bg-[#ECF4F0] dark:hover:bg-[#153127] transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#065F46] dark:text-[#DFC07A]" />
                  <span>{language === 'en' ? 'اردو' : 'English'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency(currency === 'USD' ? 'PKR' : 'USD')}
                  className="inline-flex items-center px-2.5 py-1.5 rounded-md border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D211B] text-xs font-medium text-[#1A3128] dark:text-[#DDECE4] hover:bg-[#ECF4F0] dark:hover:bg-[#153127] transition-colors tabular-nums cursor-pointer"
                >
                  {currency}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D211B] text-xs font-medium text-[#1A3128] dark:text-[#DDECE4] hover:bg-[#ECF4F0] dark:hover:bg-[#153127] transition-colors cursor-pointer"
                >
                  {theme === 'light' ? (
                    <Moon className="w-3.5 h-3.5 text-[#065F46]" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-[#DFC07A]" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us — Asymmetric editorial grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
            Why families choose Al-Noor
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
            {t.whyChooseTitle}
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-7 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-8 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                01. Qualified teachers trained for gentle online instruction
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#425A50] dark:text-[#AEC5BA] max-w-xl">
                Every learner is paired with a dedicated tutor fluent in English, Urdu, or Arabic.
                Whether a four-year-old starting Noorani Qaida or a professional refining Tajweed
                after office hours, lessons stay calm, clear, and focused.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#52695F] dark:text-[#96B0A4]">
              <span>Ijazah &amp; Alimah graduates</span>
              <span aria-hidden="true">·</span>
              <span>Separate male and female instructors</span>
              <span aria-hidden="true">·</span>
              <span>English &amp; Urdu medium</span>
            </div>
          </div>

          <div className="md:col-span-5 bg-emerald-gradient rounded-2xl p-8 text-white flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">
                02. Parent visibility without micromanagement
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#DFF0E8]">
                Track attendance, current Surah or Qaida lesson, and teacher notes inside a clean
                Parent Dashboard tailored for busy households.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuth('parent-register')}
              className="self-start inline-flex items-center gap-2 text-sm font-semibold text-[#DFC07A] hover:underline cursor-pointer"
            >
              <span>Preview parent portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-4 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7">
            <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
              03. Schedules built across time zones
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
              Book weekday or weekend slots convenient for families in Lahore, Karachi, Islamabad,
              London, Dubai, Toronto, and Houston.
            </p>
          </div>

          <div className="md:col-span-4 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7">
            <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
              04. Structured Sabaq, Sabqi &amp; Manzil revision
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
              Memorization and Tajweed tracks balance steady new lessons with daily revision so
              retention remains strong month after month.
            </p>
          </div>

          <div className="md:col-span-4 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7">
            <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
              05. Transparent PKR &amp; USD plans
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
              Clear monthly tuition packages with no hidden enrollment fees. Toggle currencies
              anytime to compare illustrative rates.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-surface-mint border-y border-[#DCE7E1] dark:border-[#1B352C] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
                Curriculum
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
                {t.featuredCoursesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>View all 8 courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {course.image ? (
                    <SafeImage
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      fallbackMotif={course.motif}
                      fallbackLabel={course.arabicTitle}
                    />
                  ) : (
                    <IslamicCourseVisual
                      motif={course.motif}
                      arabicTitle={course.arabicTitle}
                      className="w-full h-full"
                    />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-[#546B61] dark:text-[#92AD9F] flex items-center gap-1.5 mb-2">
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{course.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#425A50] dark:text-[#AEC5BA] mt-2 leading-relaxed line-clamp-3 flex-1">
                    {course.description}
                  </p>
                  <div className="pt-4 mt-4 border-t border-[#E6EFEA] dark:border-[#1A352C] flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                      {formatPrice(course.monthlyPKR, course.monthlyUSD, currency)}/mo
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openBookingModal({ type: 'course', preselectedName: course.title })
                      }
                      className="text-xs font-semibold text-[#065F46] dark:text-[#E5F2EC] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Enroll now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
            Enrollment flow
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
            {t.howItWorksTitle}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-6 border-t border-[#DCE7E1] dark:border-[#1B352C]">
          {[
            {
              step: '01. Book your free trial',
              text: 'Choose your preferred course, age group, language, and male or female teacher preference in under two minutes.',
            },
            {
              step: '02. Meet your tutor live',
              text: 'Join a calm 30-minute assessment where your teacher reviews current fluency and sets realistic monthly milestones.',
            },
            {
              step: '03. Learn on a steady rhythm',
              text: 'Attend consistent weekly sessions with lesson notes, revision summaries, and progress tracking for students and parents.',
            },
          ].map((item) => (
            <div key={item.step} className="space-y-3">
              <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
                {item.step}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers Preview */}
      <section className="bg-white dark:bg-[#0B1C16] border-y border-[#DCE7E1] dark:border-[#1B352C] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
                Faculty
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
                {t.teachersTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('teachers')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Browse teacher directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredTeachers.map((teacher) => (
              <article
                key={teacher.id}
                className="bg-[#F7FAF8] dark:bg-[#10261F] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 flex flex-col gap-5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#CFE0D7] dark:border-[#24473B] bg-[#065F46] flex items-center justify-center text-white text-xl font-bold">
                    {teacher.image ? (
                      <SafeImage
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-full h-full object-cover"
                        fallbackMotif="star"
                      />
                    ) : (
                      <span>{getInitials(teacher.name)}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3] truncate">
                      {teacher.name}
                    </h3>
                    <p className="text-xs text-[#4C645A] dark:text-[#9CB7AB] mt-0.5">
                      {teacher.honorific}
                    </p>
                    <p className="text-xs text-[#065F46] dark:text-[#DFC07A] mt-1 tabular-nums">
                      {teacher.experienceYears} years experience · {teacher.location}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#425A50] dark:text-[#B4CABE] flex-1">
                  {teacher.bio}
                </p>

                <div className="pt-4 border-t border-[#DCE7E1] dark:border-[#1F3D33] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#546B61] dark:text-[#96B0A4]">
                    {teacher.languages.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({ type: 'teacher', preselectedName: teacher.name })
                    }
                    className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Book a class
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
              Illustrative tuition
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              {t.pricingTitle}
            </h2>
            <p className="text-sm text-[#546B61] dark:text-[#96B0A4] mt-2">
              Figures shown are illustrative sample plans for demonstration, not verified market quotes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#122921] self-start"
          >
            <button
              type="button"
              onClick={() => setCurrency('PKR')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                currency === 'PKR'
                  ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                  : 'text-[#445C52] dark:text-[#A4BEB2] hover:text-[#064E3B] dark:hover:text-white'
              }`}
            >
              PKR (Pakistan)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                  : 'text-[#445C52] dark:text-[#A4BEB2] hover:text-[#064E3B] dark:hover:text-white'
              }`}
            >
              USD (International)
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 flex flex-col justify-between gap-6 border ${
                plan.popular
                  ? 'bg-emerald-gradient text-white border-transparent shadow-lg'
                  : 'bg-white dark:bg-[#0D201A] border-[#DCE7E1] dark:border-[#1F3D33] text-[#072119] dark:text-[#F0F7F3]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  {plan.popular && (
                    <span className="text-xs font-semibold text-[#DFC07A]">Recommended</span>
                  )}
                </div>
                <p
                  className={`text-xs mt-1 ${
                    plan.popular ? 'text-[#CBE4D9]' : 'text-[#546B61] dark:text-[#96B0A4]'
                  }`}
                >
                  {plan.audience}
                </p>

                <div className="mt-5 pb-5 border-b border-current/15">
                  <p className="text-3xl font-bold tabular-nums">
                    {formatPrice(plan.monthlyPKR, plan.monthlyUSD, currency)}
                    <span className="text-sm font-normal opacity-80"> / month</span>
                  </p>
                  <p className="text-xs opacity-80 mt-1 tabular-nums">
                    {plan.classesPerWeek} classes/week · {plan.classDurationMin} min · {plan.totalClassesMonth}/month
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.popular ? 'text-[#DFC07A]' : 'text-[#065F46] dark:text-emerald-400'
                        }`}
                      />
                      <span className={plan.popular ? 'text-[#EDF7F2]' : 'text-[#314A40] dark:text-[#BFD3C9]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openBookingModal({ type: 'plan', preselectedName: plan.name })}
                className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-opacity hover:opacity-95 cursor-pointer ${
                  plan.popular
                    ? 'bg-white text-[#064E3B]'
                    : 'bg-emerald-gradient text-white'
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-mint border-y border-[#DCE7E1] dark:border-[#1B352C] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
              Community voices (sample stories)
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              {t.testimonialsTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7 flex flex-col justify-between gap-5"
              >
                <blockquote className="text-[15px] leading-relaxed text-[#2D453B] dark:text-[#CBE0D6]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-[#E6EFEA] dark:border-[#1B352C] space-y-1">
                  <p className="text-sm font-bold text-[#072119] dark:text-[#F0F7F3]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">
                    {item.role} · {item.location}
                  </p>
                  <p className="text-xs text-[#065F46] dark:text-[#DFC07A] font-medium pt-1">
                    {item.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
            Answers
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
            {t.faqTitle}
          </h2>
        </div>
        <FaqAccordion items={FAQS} />
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-gradient text-white px-6 py-12 sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl space-y-5">
            <p className="font-arabic text-2xl text-[#DFC07A]" dir="rtl">
              {VERIFIED_QUOTES.taha.arabic}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {t.ctaHeading}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#D8ECE3]">
              {t.ctaSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openBookingModal({ type: 'trial' })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#064E3B] text-sm font-semibold hover:bg-[#ECF4F0] transition-colors cursor-pointer"
              >
                <span>{t.bookTrial}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openAuth('student-register')}
                className="inline-flex items-center px-6 py-3 rounded-lg border border-white/35 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                Create Demo Account
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
