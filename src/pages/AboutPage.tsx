import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { HERO_IMAGE, TAJWEED_IMAGE, VERIFIED_QUOTES } from '@/src/data/mockData';
import { SafeImage } from '@/src/components/ui/IslamicArt';

export function AboutPage() {
  const { navigate, openBookingModal } = useApp();

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410]">
      <section className="bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
              About Al-Noor Quran Academy
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3] leading-tight">
              Respectful Quran learning tailored to modern family life
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#3B5249] dark:text-[#B4CABE] max-w-2xl">
              Founded to serve households across Pakistan and diaspora Muslim communities worldwide,
              Al-Noor combines traditional scholarly pedagogy with calm, dependable one-on-one online
              instruction.
            </p>
            <div className="pt-2 space-y-1">
              <p className="font-arabic text-2xl text-[#065F46] dark:text-[#DFC07A]" dir="rtl">
                {VERIFIED_QUOTES.bukhari.arabic}
              </p>
              <p className="text-xs text-[#546B61] dark:text-[#96B0A4]">
                “{VERIFIED_QUOTES.bukhari.translation}” · {VERIFIED_QUOTES.bukhari.reference}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#CFE0D7] dark:border-[#204136] shadow-md">
              <SafeImage
                src={TAJWEED_IMAGE}
                alt="Minimalist wooden Quran stand beside ceramic green tea cup and brass pen"
                className="w-full h-full object-cover"
                fallbackMotif="arch"
                fallbackLabel="التعليم"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#072119] dark:text-[#F0F7F3] mb-8">
          Designed for every stage of life
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              group: 'Children · Ages 3–12',
              title: 'Gentle foundations & joyful habits',
              desc: 'Short, attentive sessions focused on Noorani Qaida letter recognition, daily Masnoon duas, short Surahs, and kind Islamic character guided by patient tutors.',
            },
            {
              group: 'Teenagers · Ages 13–19',
              title: 'Fluency, Tajweed & confidence',
              desc: 'Structured Nazra, Tajweed application, and relatable Seerah discussions scheduled neatly around school, college, and exam calendars.',
            },
            {
              group: 'Adults · Ages 20–40+',
              title: 'Private pace for busy schedules',
              desc: 'Morning, evening, or weekend one-on-one classes for Tajweed refinement, word-by-word translation, Tafseer, and lifelong Hifz revision.',
            },
          ].map((track) => (
            <div
              key={track.group}
              className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7 space-y-3"
            >
              <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
                {track.group}
              </p>
              <h3 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                {track.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
                {track.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl overflow-hidden">
          <div className="lg:col-span-5 h-64 lg:h-full min-h-[260px]">
            <SafeImage
              src={HERO_IMAGE}
              alt="Peaceful online Quran learning environment"
              className="w-full h-full object-cover"
              fallbackMotif="lattice"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#072119] dark:text-[#F0F7F3]">
              Start with a conversation, not a commitment
            </h2>
            <p className="text-[15px] leading-relaxed text-[#425A50] dark:text-[#AEC5BA]">
              We match each family based on age, language comfort (Urdu, English, or Arabic),
              time zone, and teacher gender preference. Try a complimentary evaluation class to see
              our teaching approach firsthand.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openBookingModal({ type: 'trial' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('teachers')}
                className="px-5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] text-sm font-semibold text-[#173026] dark:text-[#E1EEE7] hover:bg-[#ECF4F0] dark:hover:bg-[#143026] transition-colors cursor-pointer"
              >
                Meet Teachers
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
