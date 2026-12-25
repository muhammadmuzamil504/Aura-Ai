import React from 'react';
import { Check, Minus } from 'lucide-react';
import { PRICING_PLANS, FAQS } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { formatPrice } from '@/src/lib/format';
import { FaqAccordion } from '@/src/components/ui/FaqAccordion';

const COMPARISON_ROWS = [
  { label: 'One-on-one live classes', basic: 'Yes', standard: 'Yes', premium: 'Yes' },
  { label: 'Classes per week', basic: '2', standard: '3', premium: '5' },
  { label: 'Session duration', basic: '30 min', standard: '30 min', premium: '40 min' },
  { label: 'Total monthly classes', basic: '8', standard: '12', premium: '20' },
  { label: 'Male or female tutor choice', basic: 'Yes', standard: 'Yes', premium: 'Yes' },
  { label: 'Weekly parent progress notes', basic: 'Monthly', standard: 'Weekly', premium: 'Weekly + Call' },
  { label: 'Hifz Sabaq / Sabqi tracking', basic: false, standard: 'Optional', premium: 'Included' },
  { label: 'Milestone certificate', basic: false, standard: false, premium: 'Included' },
];

export function PricingPage() {
  const { currency, setCurrency, openBookingModal } = useApp();

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410] min-h-[80vh]">
      <section className="bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
              Monthly tuition packages
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              Simple, Transparent Plans
            </h1>
            <p className="text-[16px] leading-relaxed text-[#3B5249] dark:text-[#B4CABE]">
              Choose a weekly rhythm that matches your family routine. All values below are
              illustrative tuition examples shown in both PKR and USD, not verified market rates.
            </p>
          </div>

          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center p-1 rounded-lg bg-[#E9F2ED] dark:bg-[#10261F] self-start"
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
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-8 flex flex-col justify-between gap-7 border ${
                plan.popular
                  ? 'bg-emerald-gradient text-white border-transparent shadow-lg'
                  : 'bg-white dark:bg-[#0D201A] border-[#DCE7E1] dark:border-[#1F3D33] text-[#072119] dark:text-[#F0F7F3]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-2xl font-bold">{plan.name}</h2>
                  {plan.popular && (
                    <span className="text-xs font-semibold text-[#DFC07A]">Most popular</span>
                  )}
                </div>
                <p
                  className={`text-sm mt-1 ${
                    plan.popular ? 'text-[#CBE4D9]' : 'text-[#546B61] dark:text-[#96B0A4]'
                  }`}
                >
                  {plan.audience}
                </p>

                <div className="mt-6 pb-6 border-b border-current/15">
                  <p className="text-4xl font-bold tabular-nums">
                    {formatPrice(plan.monthlyPKR, plan.monthlyUSD, currency)}
                  </p>
                  <p className="text-xs opacity-80 mt-1.5 tabular-nums">
                    Illustrative · {plan.classesPerWeek} classes/week ({plan.classDurationMin} min each) ·{' '}
                    {plan.totalClassesMonth} classes/month
                  </p>
                  <p className="text-xs opacity-75 mt-1 tabular-nums">
                    Alternate reference:{' '}
                    {currency === 'PKR'
                      ? `$${plan.monthlyUSD} USD/mo`
                      : `PKR ${plan.monthlyPKR.toLocaleString('en-PK')}/mo`}
                  </p>
                </div>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    plan.popular ? 'text-[#E3F2EB]' : 'text-[#425A50] dark:text-[#AEC5BA]'
                  }`}
                >
                  {plan.description}
                </p>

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
                className={`w-full py-3 rounded-lg text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer ${
                  plan.popular ? 'bg-white text-[#064E3B]' : 'bg-emerald-gradient text-white'
                }`}
              >
                Enroll in {plan.name}
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3] mb-6">
            Plan comparison
          </h2>
          <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#DCE7E1] dark:border-[#1F3D33] text-xs font-semibold text-[#546B61] dark:text-[#96B0A4]">
                  <th className="py-4 px-6">Feature</th>
                  <th className="py-4 px-6">Basic Plan</th>
                  <th className="py-4 px-6 text-[#064E3B] dark:text-[#DFC07A]">Standard Plan</th>
                  <th className="py-4 px-6">Premium Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EFEA] dark:divide-[#19332A] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-[#F7FAF8] dark:hover:bg-[#11261F]">
                    <td className="py-3.5 px-6 font-medium text-[#183027] dark:text-[#DCECE4]">
                      {row.label}
                    </td>
                    {(['basic', 'standard', 'premium'] as const).map((tier) => {
                      const val = row[tier];
                      return (
                        <td
                          key={tier}
                          className="py-3.5 px-6 tabular-nums text-[#3F564D] dark:text-[#B4CABE]"
                        >
                          {val === false ? (
                            <Minus className="w-4 h-4 text-[#95ACA2] dark:text-[#4D6D60]" aria-label="Not included" />
                          ) : (
                            val
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#647B71] dark:text-[#8DA89C] mt-3">
            Note: Tuition amounts are illustrative figures for demonstration purposes; no live
            billing or payment processing is enabled.
          </p>
        </div>

        {/* Fee FAQs */}
        <div className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3] mb-6">
            Questions about enrollment &amp; fees
          </h2>
          <FaqAccordion items={FAQS.filter((f) => ['f1', 'f4', 'f5'].includes(f.id))} />
        </div>
      </section>
    </div>
  );
}
