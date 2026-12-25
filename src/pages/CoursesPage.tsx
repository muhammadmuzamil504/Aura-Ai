import React, { useMemo, useState } from 'react';
import { Search, Check, X } from 'lucide-react';
import { COURSES } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { formatPrice } from '@/src/lib/format';
import { IslamicCourseVisual, SafeImage } from '@/src/components/ui/IslamicArt';
import type { Course } from '@/src/types';

type FilterCategory = 'All' | Course['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Foundation',
  'Recitation',
  'Memorization',
  'Understanding',
  'Kids',
];

export function CoursesPage() {
  const { currency, setCurrency, openBookingModal } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FilterCategory>('All');
  const [level, setLevel] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchCat = category === 'All' || course.category === category;
      const matchLevel = level === 'All' || course.level === level;
      const matchQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchLevel && matchQuery;
    });
  }, [query, category, level]);

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410] min-h-[80vh]">
      <section className="bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
              Course catalog · 8 structured programs
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              Quran &amp; Islamic Studies Courses
            </h1>
            <p className="text-[16px] leading-relaxed text-[#3B5249] dark:text-[#B4CABE]">
              One-on-one live classes tailored for beginners, young children, teenagers, and adults
              seeking Tajweed, Hifz, Translation, or Tafseer.
            </p>
          </div>

          {/* Search & Filters toolbar */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#10261F]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    category === cat
                      ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                      : 'text-[#445C52] dark:text-[#A4BEB2] hover:text-[#064E3B] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="w-4 h-4 text-[#5D756A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses..."
                  aria-label="Search courses"
                  className="w-full pl-9 pr-8 py-2 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D201A] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#647B71] hover:text-[#0E1F19] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                aria-label="Filter by learning level"
                className="px-3 py-2 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D201A] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
              >
                <option value="All">All levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="All Levels">Multi-level</option>
              </select>

              <button
                type="button"
                onClick={() => setCurrency(currency === 'USD' ? 'PKR' : 'USD')}
                className="px-3 py-2 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D201A] text-xs font-semibold text-[#064E3B] dark:text-[#DFC07A] tabular-nums cursor-pointer"
              >
                {currency}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-12 text-center space-y-3">
            <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
              No matching courses found
            </h2>
            <p className="text-sm text-[#4C645A] dark:text-[#9BB5AA]">
              Try adjusting your search term or clearing the category and level filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setLevel('All');
              }}
              className="mt-2 px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((course) => (
              <article
                key={course.id}
                className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {course.image ? (
                    <SafeImage
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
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

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#546B61] dark:text-[#96B0A4] mb-2">
                    <span>{course.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{course.duration}</span>
                  </div>

                  <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                    {course.title}
                  </h2>
                  <p className="text-xs text-[#647B71] dark:text-[#8DA89C] mt-0.5">
                    {course.ageGroup} · {course.sessionsPerWeek}
                  </p>

                  <p className="text-sm leading-relaxed text-[#425A50] dark:text-[#B4CABE] mt-3">
                    {course.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-[#2D453B] dark:text-[#C5DAD0] flex-1">
                    {course.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#065F46] dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5 mt-5 border-t border-[#E6EFEA] dark:border-[#1B352C] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5D756A] dark:text-[#8FA89C]">Illustrative fee</p>
                      <p className="text-base font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                        {formatPrice(course.monthlyPKR, course.monthlyUSD, currency)}/mo
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBookingModal({ type: 'course', preselectedName: course.title })
                      }
                      className="px-4 py-2.5 rounded-lg bg-emerald-gradient text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
