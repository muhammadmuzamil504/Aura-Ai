import React, { useState } from 'react';
import { Calendar, Plus, Users, CheckCircle2 } from 'lucide-react';
import { TEACHER_STUDENTS, TEACHERS } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { SafeImage } from '@/src/components/ui/IslamicArt';
import type { TeacherStudent } from '@/src/types';

export function TeacherDashboard({ activeTab }: { activeTab: string }) {
  const { pushToast } = useApp();
  const [students, setStudents] = useState<TeacherStudent[]>(TEACHER_STUDENTS);
  const [lessonEntries, setLessonEntries] = useState([
    {
      id: 'le1',
      student: 'Hamza Tariq',
      topic: 'Surah Al-Mulk · Ayat 1–10 (Ghunnah focus)',
      date: '20 Dec 2026',
    },
    {
      id: 'le2',
      student: 'Amina Farhan',
      topic: 'Juz 30 · Surah An-Naba Sabqi check',
      date: '19 Dec 2026',
    },
  ]);
  const [newLessonStudent, setNewLessonStudent] = useState(TEACHER_STUDENTS[0].name);
  const [newLessonTopic, setNewLessonTopic] = useState('');

  const profile = TEACHERS[0];

  const markAttendance = (id: string, nextStatus: TeacherStudent['attendanceToday']) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, attendanceToday: nextStatus } : s))
    );
    const target = students.find((s) => s.id === id);
    pushToast({
      title: 'Attendance updated locally',
      description: `${target?.name ?? 'Student'} marked as ${nextStatus}.`,
      variant: 'success',
    });
  };

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTopic.trim()) {
      pushToast({
        title: 'Lesson topic required',
        description: 'Enter a brief Surah, rule, or Qaida lesson name.',
        variant: 'error',
      });
      return;
    }
    setLessonEntries((prev) => [
      {
        id: `le-${Date.now()}`,
        student: newLessonStudent,
        topic: newLessonTopic.trim(),
        date: 'Today',
      },
      ...prev,
    ]);
    setNewLessonTopic('');
    pushToast({
      title: 'Lesson entry added',
      description: `Logged for ${newLessonStudent} in your local session.`,
      variant: 'success',
    });
  };

  const markedPresent = students.filter((s) => s.attendanceToday === 'Present').length;

  if (activeTab === 'lessons') {
    return (
      <div className="space-y-6 max-w-4xl">
        <form
          onSubmit={handleAddLesson}
          className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
            Log a Lesson Note
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                Student
              </label>
              <select
                value={newLessonStudent}
                onChange={(e) => setNewLessonStudent(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE]"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                Lesson Topic / Homework Note
              </label>
              <input
                type="text"
                value={newLessonTopic}
                onChange={(e) => setNewLessonTopic(e.target.value)}
                placeholder="e.g. Surah Al-Feel — Tajweed review of Idgham"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE]"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Lesson Log</span>
          </button>
        </form>

        <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6">
          <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] mb-4">
            Recent Lesson Logs
          </h3>
          <div className="divide-y divide-[#E7EFEA] dark:divide-[#1A342B]">
            {lessonEntries.map((entry) => (
              <div key={entry.id} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#065F46] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                      {entry.topic}
                    </p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">{entry.student}</p>
                  </div>
                </div>
                <span className="text-xs text-[#647B71] dark:text-[#8DA89C] tabular-nums">
                  {entry.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Teacher Header Card */}
      <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#CFE0D7] dark:border-[#24463A]">
            <SafeImage src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
              {profile.name}
            </h2>
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
              {profile.honorific} · {profile.timezone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm tabular-nums">
          <div>
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">Assigned today</p>
            <p className="text-xl font-bold text-[#064E3B] dark:text-[#DFC07A]">{students.length}</p>
          </div>
          <div>
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">Marked present</p>
            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
              {markedPresent}/{students.length}
            </p>
          </div>
        </div>
      </div>

      {/* Students & Attendance Management Table */}
      <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E6EFEA] dark:border-[#1B352C] flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3] flex items-center gap-2">
            {activeTab === 'attendance' ? (
              <Calendar className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A]" />
            ) : (
              <Users className="w-4 h-4 text-[#065F46] dark:text-[#DFC07A]" />
            )}
            <span>
              {activeTab === 'attendance'
                ? 'Attendance Management (Today)'
                : 'Assigned Students & Daily Sessions'}
            </span>
          </h3>
          <span className="text-xs text-[#546B61] dark:text-[#96B0A4]">
            Click a status button to update attendance locally
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-[#DCE7E1] dark:border-[#1F3D33] text-xs font-semibold text-[#546B61] dark:text-[#96B0A4]">
                <th className="py-3 px-6">Student</th>
                <th className="py-3 px-6">Course &amp; Current Lesson</th>
                <th className="py-3 px-6">Progress</th>
                <th className="py-3 px-6">Next Class</th>
                <th className="py-3 px-6">Today&apos;s Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF4F0] dark:divide-[#19332A] text-sm">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-[#F7FAF8] dark:hover:bg-[#11261F]">
                  <td className="py-4 px-6">
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">{s.name}</p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4] tabular-nums">
                      Age {s.age} · {s.country}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-medium text-[#274036] dark:text-[#CBE0D6]">{s.courseTitle}</p>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-0.5">
                      {s.currentLesson}
                    </p>
                  </td>
                  <td className="py-4 px-6 tabular-nums">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[#E6EFEA] dark:bg-[#19332A] overflow-hidden">
                        <div
                          className="h-full bg-emerald-gradient rounded-full"
                          style={{ width: `${s.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#064E3B] dark:text-[#DFC07A]">
                        {s.progressPercent}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-xs text-[#3C554B] dark:text-[#B4CABE] tabular-nums">
                    {s.nextClassTime}
                  </td>
                  <td className="py-4 px-6">
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#EEF4F0] dark:bg-[#122921]">
                      {(['Present', 'Late', 'Absent'] as const).map((status) => {
                        const active = s.attendanceToday === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => markAttendance(s.id, status)}
                            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? status === 'Present'
                                  ? 'bg-[#065F46] text-white'
                                  : status === 'Late'
                                  ? 'bg-[#B78A2E] text-white'
                                  : 'bg-rose-700 text-white'
                                : 'text-[#4C645A] dark:text-[#9BB5AA] hover:text-[#072119] dark:hover:text-white'
                            }`}
                          >
                            {status}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
