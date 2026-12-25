import React, { useState } from 'react';
import { Calendar, CheckCircle2, BookOpen, Clock } from 'lucide-react';
import {
  ATTENDANCE_OVERVIEW,
  COMPLETED_LESSONS,
  STUDENT_SESSIONS,
  TEACHERS,
} from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { SafeImage } from '@/src/components/ui/IslamicArt';

export function StudentDashboard({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  const { user, enrollments, openBookingModal, pushToast } = useApp();
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [preferredTz, setPreferredTz] = useState(user?.timezone ?? 'PKT (UTC+5)');
  const primaryTeacher = TEACHERS[0];

  const upcomingSessions = STUDENT_SESSIONS.filter((s) => s.status === 'Upcoming');

  if (activeTab === 'courses') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3]">
              Enrolled Courses
            </h2>
            <p className="text-sm text-[#546B61] dark:text-[#96B0A4]">
              Sample enrollments plus any requests added during your browser session.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal({ type: 'course' })}
            className="px-4 py-2 rounded-lg bg-emerald-gradient text-white text-xs font-semibold cursor-pointer"
          >
            Request Another Course
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Quran with Tajweed',
              teacher: 'Qari Tariq Mehmood',
              progress: 72,
              lesson: 'Surah Al-Mulk · Ayat 1–10',
              schedule: 'Mon & Wed · 6:30 PM PKT',
            },
            {
              title: 'Basic Islamic Education',
              teacher: 'Ustadh Bilal Ahmed',
              progress: 58,
              lesson: 'Etiquettes of Wudu & Evening Duas',
              schedule: 'Fri · 5:00 PM PKT',
            },
          ].map((c) => (
            <div
              key={c.title}
              className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 space-y-4"
            >
              <div>
                <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">{c.title}</h3>
                <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
                  {c.teacher} · {c.schedule}
                </p>
              </div>
              <p className="text-sm text-[#395147] dark:text-[#B9CFC5]">Current: {c.lesson}</p>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-[#4C645A] dark:text-[#9BB5AA]">Course progress</span>
                  <span className="text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                    {c.progress}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E6EFEA] dark:bg-[#19332A] overflow-hidden">
                  <div
                    className="h-full bg-emerald-gradient rounded-full"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {enrollments.length > 0 && (
          <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6">
            <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] mb-3">
              Requests saved in this browser
            </h3>
            <ul className="divide-y divide-[#E7EFEA] dark:divide-[#1A342B] text-sm">
              {enrollments.map((e) => (
                <li key={e.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">{e.itemName}</p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">{e.detail}</p>
                  </div>
                  <span className="text-xs text-[#065F46] dark:text-[#DFC07A] tabular-nums">
                    {e.submittedAt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'schedule') {
    return (
      <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E6EFEA] dark:border-[#1B352C]">
          <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
            Weekly Class Schedule
          </h2>
          <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
            Sample upcoming and completed sessions in PKT and GMT.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#DCE7E1] dark:border-[#1F3D33] text-xs font-semibold text-[#546B61] dark:text-[#96B0A4]">
                <th className="py-3 px-6">Day &amp; Time</th>
                <th className="py-3 px-6">Course</th>
                <th className="py-3 px-6">Lesson Topic</th>
                <th className="py-3 px-6">Teacher</th>
                <th className="py-3 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF4F0] dark:divide-[#19332A] text-sm">
              {STUDENT_SESSIONS.map((s) => (
                <tr key={s.id} className="hover:bg-[#F7FAF8] dark:hover:bg-[#11261F]">
                  <td className="py-3.5 px-6 tabular-nums">
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">{s.day}</p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">
                      {s.timePKT} PKT / {s.timeGMT} GMT
                    </p>
                  </td>
                  <td className="py-3.5 px-6 text-[#2B4339] dark:text-[#C4D9CF]">{s.courseTitle}</td>
                  <td className="py-3.5 px-6 text-xs text-[#4C645A] dark:text-[#A4BEB2]">
                    {s.lessonTopic}
                  </td>
                  <td className="py-3.5 px-6 text-xs text-[#375147] dark:text-[#B9CFC5]">
                    {s.teacherName}
                  </td>
                  <td className="py-3.5 px-6 text-xs font-semibold">
                    <span
                      className={
                        s.status === 'Completed'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#B78A2E] dark:text-[#DFC07A]'
                      }
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === 'progress') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3] mb-5">
            Completed Lessons Log
          </h2>
          <div className="divide-y divide-[#E8F0EB] dark:divide-[#1A342B]">
            {COMPLETED_LESSONS.map((l) => (
              <div key={l.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#065F46] dark:text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                      {l.title}
                    </p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
                      {l.course} · {l.note}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-[#647B71] dark:text-[#8DA89C] tabular-nums shrink-0">
                  {l.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6">
          <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] mb-4">
            Attendance Overview (4 Months)
          </h3>
          <div className="grid grid-cols-4 gap-4 items-end h-40">
            {ATTENDANCE_OVERVIEW.map((m) => {
              const pct = Math.round((m.present / m.total) * 100);
              return (
                <div key={m.month} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-semibold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                    {pct}%
                  </span>
                  <div className="w-full max-w-[56px] bg-[#E6EFEA] dark:bg-[#19332A] rounded-t-lg overflow-hidden h-24 flex items-end">
                    <div
                      className="w-full bg-emerald-gradient rounded-t-lg"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#546B61] dark:text-[#96B0A4] tabular-nums">
                    {m.month} ({m.present}/{m.total})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'settings') {
    return (
      <div className="max-w-2xl bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
            Student Preferences
          </h2>
          <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
            Changes update local demo preferences only.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              defaultValue={user?.name ?? 'Hamza Tariq'}
              readOnly
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-[#F5F9F7] dark:bg-[#091813] text-sm text-[#4C645A] dark:text-[#9BB5AA]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
              Preferred Time Zone
            </label>
            <select
              value={preferredTz}
              onChange={(e) => setPreferredTz(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE]"
            >
              <option>PKT (UTC+5)</option>
              <option>GST (UTC+4)</option>
              <option>GMT / BST (UK)</option>
              <option>EST (North America)</option>
            </select>
          </div>

          <label className="flex items-center justify-between gap-4 py-3 border-y border-[#E6EFEA] dark:border-[#1B352C] cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                Class reminder notifications
              </p>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">
                Show simulated reminders 30 minutes before class
              </p>
            </div>
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#065F46]"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={() =>
            pushToast({
              title: 'Preferences saved locally',
              description: `Timezone set to ${preferredTz}.`,
              variant: 'success',
            })
          }
          className="px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
        >
          Save Preferences
        </button>
      </div>
    );
  }

  // Overview
  return (
    <div className="space-y-6">
      <div className="bg-emerald-gradient rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="font-arabic text-xl text-[#DFC07A]" dir="rtl">
            السَّلَامُ عَلَيْكُمْ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-1">
            Welcome back, {user?.name ?? 'Hamza Tariq'}
          </h2>
          <p className="text-sm text-[#D6EBE1] mt-1">
            Your next Quran with Tajweed session starts Monday at 6:30 PM PKT.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('schedule')}
          className="self-start sm:self-center px-5 py-2.5 rounded-lg bg-white text-[#064E3B] text-sm font-semibold hover:bg-[#ECF4F0] transition-colors whitespace-nowrap cursor-pointer"
        >
          View Schedule
        </button>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active courses', value: '2', sub: 'Tajweed & Islamic Ed.' },
          { label: 'Overall progress', value: '65%', sub: 'Steady monthly pace' },
          { label: 'Attendance rate', value: '94%', sub: '44 of 47 classes' },
          { label: 'Completed lessons', value: '18', sub: '4 logged this month' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-5"
          >
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">{stat.label}</p>
            <p className="text-2xl font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums mt-1">
              {stat.value}
            </p>
            <p className="text-[11px] text-[#6A8177] dark:text-[#86A396] mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Upcoming Classes */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A]" />
              <span>Upcoming Classes</span>
            </h3>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline cursor-pointer"
            >
              Full schedule
            </button>
          </div>
          <div className="divide-y divide-[#E8F0EB] dark:divide-[#1A342B]">
            {upcomingSessions.map((s) => (
              <div key={s.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                    {s.courseTitle}
                  </p>
                  <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
                    {s.lessonTopic}
                  </p>
                </div>
                <div className="sm:text-right text-xs tabular-nums shrink-0">
                  <p className="font-semibold text-[#064E3B] dark:text-[#DFC07A]">
                    {s.day} · {s.timePKT} PKT
                  </p>
                  <p className="text-[#647B71] dark:text-[#8DA89C]">{s.durationMin} min</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assigned Teacher */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A]" />
            <span>Primary Teacher</span>
          </h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#CFE0D7] dark:border-[#24463A]">
              <SafeImage
                src={primaryTeacher.image}
                alt={primaryTeacher.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-base font-bold text-[#072119] dark:text-[#F0F7F3]">
                {primaryTeacher.name}
              </p>
              <p className="text-xs text-[#065F46] dark:text-[#DFC07A]">
                {primaryTeacher.specialization}
              </p>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5 tabular-nums">
                {primaryTeacher.experienceYears} years exp. · {primaryTeacher.location}
              </p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
            {primaryTeacher.bio}
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs text-[#546B61] dark:text-[#96B0A4]">
            <Clock className="w-3.5 h-3.5" />
            <span className="tabular-nums">{primaryTeacher.availability}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
