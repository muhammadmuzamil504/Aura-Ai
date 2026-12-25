import React, { useState } from 'react';
import { Calendar, Users, CreditCard } from 'lucide-react';
import { PARENT_CHILDREN, PRICING_PLANS, TEACHERS } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { formatPrice } from '@/src/lib/format';
import { SafeImage } from '@/src/components/ui/IslamicArt';

export function ParentDashboard({ activeTab }: { activeTab: string }) {
  const { currency, setCurrency, openBookingModal } = useApp();
  const [selectedChildId, setSelectedChildId] = useState(PARENT_CHILDREN[0].id);
  const selectedChild =
    PARENT_CHILDREN.find((c) => c.id === selectedChildId) ?? PARENT_CHILDREN[0];
  const teacher = TEACHERS[1]; // Ustadha Ayesha Siddiqui
  const activePlan = PRICING_PLANS[1]; // Standard Plan

  if (activeTab === 'teachers') {
    return (
      <div className="max-w-3xl bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A]" />
          <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
            Assigned Family Teacher
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-[#CFE0D7] dark:border-[#24463A]">
            <SafeImage src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">{teacher.name}</h3>
            <p className="text-sm font-medium text-[#065F46] dark:text-[#DFC07A]">
              {teacher.honorific}
            </p>
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4] tabular-nums">
              {teacher.qualifications.join(' · ')}
            </p>
            <p className="text-xs text-[#546B61] dark:text-[#96B0A4] tabular-nums">
              Availability: {teacher.availability}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#425A50] dark:text-[#B4CABE]">{teacher.bio}</p>

        <button
          type="button"
          onClick={() => openBookingModal({ type: 'teacher', preselectedName: teacher.name })}
          className="px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
        >
          Request Schedule Adjustment
        </button>
      </div>
    );
  }

  if (activeTab === 'billing') {
    return (
      <div className="max-w-3xl space-y-6">
        <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A]" />
              <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                Subscription Information (Illustrative)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setCurrency(currency === 'USD' ? 'PKR' : 'USD')}
              className="px-3 py-1.5 rounded-md border border-[#C9D8D0] dark:border-[#24463A] text-xs font-semibold text-[#064E3B] dark:text-[#DFC07A] cursor-pointer"
            >
              Show in {currency === 'USD' ? 'PKR' : 'USD'}
            </button>
          </div>

          <div className="p-5 rounded-xl bg-[#F3F8F5] dark:bg-[#112720] border border-[#DCE7E1] dark:border-[#1F3D33] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">Current sample plan</p>
              <h3 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                {activePlan.name} × 2 children
              </h3>
              <p className="text-xs text-[#4C645A] dark:text-[#9BB5AA] mt-1 tabular-nums">
                {activePlan.classesPerWeek} classes/week per child · {activePlan.classDurationMin} min sessions
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-2xl font-bold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                {formatPrice(activePlan.monthlyPKR * 2, activePlan.monthlyUSD * 2, currency)}
              </p>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">Illustrative monthly total</p>
            </div>
          </div>

          <p className="text-xs text-[#647B71] dark:text-[#8DA89C]">
            No real payment card is stored or billed in this frontend demonstration.
          </p>

          <button
            type="button"
            onClick={() => openBookingModal({ type: 'plan', preselectedName: activePlan.name })}
            className="px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
          >
            Request Plan Change
          </button>
        </div>
      </div>
    );
  }

  // Overview & Schedules tabs
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3]">
            Family Learning Overview
          </h2>
          <p className="text-sm text-[#546B61] dark:text-[#96B0A4]">
            Monitor progress, attendance, and teacher feedback for both enrolled children.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#10261F] self-start">
          {PARENT_CHILDREN.map((child) => (
            <button
              key={child.id}
              type="button"
              onClick={() => setSelectedChildId(child.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                selectedChildId === child.id
                  ? 'bg-white dark:bg-[#065F46] text-[#064E3B] dark:text-white shadow-sm'
                  : 'text-[#445C52] dark:text-[#A4BEB2]'
              }`}
            >
              {child.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected child highlight */}
      <div className="grid md:grid-cols-2 gap-6">
        {PARENT_CHILDREN.map((child) => {
          const highlighted = child.id === selectedChild.id;
          return (
            <div
              key={child.id}
              onClick={() => setSelectedChildId(child.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setSelectedChildId(child.id);
              }}
              className={`rounded-2xl p-6 border transition-all cursor-pointer ${
                highlighted
                  ? 'bg-white dark:bg-[#0F261F] border-[#065F46] dark:border-[#DFC07A] shadow-sm'
                  : 'bg-white dark:bg-[#0D201A] border-[#DCE7E1] dark:border-[#1F3D33] opacity-85 hover:opacity-100'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#072119] dark:text-[#F0F7F3]">
                    {child.name}
                  </h3>
                  <p className="text-xs text-[#546B61] dark:text-[#96B0A4] tabular-nums">
                    Age {child.age} · {child.courseTitle}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] tabular-nums">
                  {child.attendancePercent}% attendance
                </span>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#4C645A] dark:text-[#9BB5AA]">Curriculum progress</span>
                  <span className="font-semibold text-[#064E3B] dark:text-[#DFC07A] tabular-nums">
                    {child.progressPercent}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E6EFEA] dark:bg-[#19332A] overflow-hidden">
                  <div
                    className="h-full bg-emerald-gradient rounded-full"
                    style={{ width: `${child.progressPercent}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-[#314A40] dark:text-[#BFD3C9] mt-4">
                <span className="font-semibold">Current lesson:</span> {child.currentLesson}
              </p>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-1 tabular-nums flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Next class: {child.nextSession}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Selected child teacher note */}
      <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#072119] dark:text-[#F0F7F3]">
            Latest Teacher Note — {selectedChild.name}
          </h3>
          <span className="text-xs text-[#546B61] dark:text-[#96B0A4]">
            {selectedChild.teacherName}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#3B5249] dark:text-[#B9CFC5]">
          “{selectedChild.recentNote}”
        </p>
      </div>
    </div>
  );
}
