import React, { useMemo, useState } from 'react';
import { Search, Clock, Languages, Award } from 'lucide-react';
import { TEACHERS } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { getInitials } from '@/src/lib/format';
import { SafeImage } from '@/src/components/ui/IslamicArt';

export function TeachersPage() {
  const { openBookingModal } = useApp();
  const [genderFilter, setGenderFilter] = useState<'All' | 'Male' | 'Female'>('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHERS.filter((t) => {
      const matchGender = genderFilter === 'All' || t.gender === genderFilter;
      const matchLang = languageFilter === 'All' || t.languages.includes(languageFilter);
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.specialization.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q);
      return matchGender && matchLang && matchQuery;
    });
  }, [genderFilter, languageFilter, query]);

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410] min-h-[80vh]">
      <section className="bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
              Teacher directory · Male &amp; female scholars
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              Experienced Quran Teachers
            </h1>
            <p className="text-[16px] leading-relaxed text-[#3B5249] dark:text-[#B4CABE]">
              Choose from certified Qaris, Hafiz instructors, and female Alimah tutors supporting
              students in English, Urdu, Punjabi, and Arabic.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#10261F] self-start">
              {(['All', 'Female', 'Male'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenderFilter(g)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    genderFilter === g
                      ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                      : 'text-[#445C52] dark:text-[#A4BEB2] hover:text-[#064E3B] dark:hover:text-white'
                  }`}
                >
                  {g === 'All' ? 'All teachers' : `${g} tutors`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-60 sm:flex-none">
                <Search className="w-4 h-4 text-[#5D756A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name or focus..."
                  aria-label="Search teachers"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D201A] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                aria-label="Filter by language"
                className="px-3 py-2 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#0D201A] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
              >
                <option value="All">All languages</option>
                <option value="English">English</option>
                <option value="Urdu">Urdu</option>
                <option value="Arabic">Arabic</option>
                <option value="Punjabi">Punjabi</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-12 text-center space-y-3">
            <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
              No teachers match your filters
            </h2>
            <p className="text-sm text-[#4C645A] dark:text-[#9BB5AA]">
              Reset filters to browse all sample faculty profiles.
            </p>
            <button
              type="button"
              onClick={() => {
                setGenderFilter('All');
                setLanguageFilter('All');
                setQuery('');
              }}
              className="mt-2 px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
            >
              Show all teachers
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((teacher) => (
              <article
                key={teacher.id}
                className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 flex flex-col gap-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#CFE0D7] dark:border-[#24473B] bg-emerald-gradient flex items-center justify-center text-white text-xl font-bold">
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
                    <h2 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
                      {teacher.name}
                    </h2>
                    <p className="text-xs font-medium text-[#065F46] dark:text-[#DFC07A] mt-0.5">
                      {teacher.specialization}
                    </p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-1 tabular-nums">
                      {teacher.experienceYears} yrs experience · {teacher.location}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#425A50] dark:text-[#B4CABE]">
                  {teacher.bio}
                </p>

                <div className="space-y-2.5 text-xs text-[#314A40] dark:text-[#BFD3C9] flex-1">
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                    <span>{teacher.qualifications.join(' · ')}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Languages className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                    <span>{teacher.languages.join(', ')}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                    <span className="tabular-nums">{teacher.availability}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6EFEA] dark:border-[#1B352C] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#647B71] dark:text-[#8DA89C] tabular-nums">
                    {teacher.studentsCount} active students (sample)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({ type: 'teacher', preselectedName: teacher.name })
                    }
                    className="px-4 py-2 rounded-lg bg-emerald-gradient text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
                  >
                    Book a Class
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
