import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MessageCircle, Clock, MapPin, CheckCircle2, Send } from 'lucide-react';
import { FAQS } from '@/src/data/mockData';
import { useApp } from '@/src/hooks/useAppState';
import { FaqAccordion } from '@/src/components/ui/FaqAccordion';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Please select or enter a subject'),
  message: z.string().min(10, 'Please share a brief message (at least 10 characters)'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const { pushToast, openBookingModal } = useApp();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: 'Free Trial & Class Timing',
      message: '',
    },
  });

  const onSubmit = async (values: ContactValues) => {
    await new Promise((r) => setTimeout(r, 400));
    setSent(true);
    reset();
    pushToast({
      title: 'Message recorded (demo)',
      description: `Thank you, ${values.name}. No external email was sent in this preview.`,
      variant: 'success',
    });
  };

  return (
    <div className="bg-[#F7FAF8] dark:bg-[#071410] min-h-[80vh]">
      <section className="bg-islamic-lattice border-b border-[#DCE7E1] dark:border-[#1B352C] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] mb-2">
              Contact admissions
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#072119] dark:text-[#F0F7F3]">
              Get in Touch With Our Team
            </h1>
            <p className="text-[16px] leading-relaxed text-[#3B5249] dark:text-[#B4CABE] mt-3">
              Ask about course placement, female tutors, sibling schedules, or time zone coordination
              between Pakistan and abroad.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                Direct channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">Email</p>
                    <p className="text-[#4C645A] dark:text-[#9BB5AA]">
                      admissions@alnoor-academy.example
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                      WhatsApp Coordination
                    </p>
                    <p className="text-[#4C645A] dark:text-[#9BB5AA] tabular-nums">
                      +92 300 000 1122 (Sample number)
                    </p>
                    <button
                      type="button"
                      onClick={() => openBookingModal({ type: 'trial' })}
                      className="text-xs font-semibold text-[#065F46] dark:text-[#DFC07A] hover:underline mt-1 cursor-pointer"
                    >
                      Schedule callback via trial form
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">Support Hours</p>
                    <p className="text-[#4C645A] dark:text-[#9BB5AA] tabular-nums">
                      Monday – Saturday · 10:00 AM – 11:00 PM PKT
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#065F46] dark:text-[#DFC07A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">Serving Worldwide</p>
                    <p className="text-[#4C645A] dark:text-[#9BB5AA]">
                      Pakistan, UK, UAE, Saudi Arabia, US, Canada, Europe &amp; Australia
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6EFEA] dark:border-[#1B352C]">
                <p className="text-xs font-semibold text-[#546B61] dark:text-[#96B0A4] mb-2">
                  Community links (placeholder)
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#065F46] dark:text-[#DFC07A]">
                  {['YouTube', 'Instagram', 'Facebook'].map((platform) => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() =>
                        pushToast({
                          title: `${platform} preview`,
                          description: 'External social profiles are not linked in this demo.',
                          variant: 'info',
                        })
                      }
                      className="hover:underline cursor-pointer"
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl p-7 sm:p-9">
              {sent ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#065F46] dark:text-emerald-400 mx-auto" />
                  <h2 className="text-2xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                    Thank you for reaching out
                  </h2>
                  <p className="text-sm text-[#425A50] dark:text-[#AEC5BA] max-w-md mx-auto">
                    Your inquiry was handled locally in this frontend demo. In a live deployment, an
                    admissions coordinator would respond within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-5 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div>
                    <h2 className="text-xl font-bold text-[#072119] dark:text-[#F0F7F3]">
                      Send an inquiry
                    </h2>
                    <p className="text-xs text-[#546B61] dark:text-[#96B0A4] mt-1">
                      Form validation is live; submission is simulated locally.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Your Name
                      </label>
                      <input
                        {...register('name')}
                        placeholder="e.g. Nadia Ahmed"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Topic
                    </label>
                    <select
                      {...register('subject')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    >
                      <option>Free Trial &amp; Class Timing</option>
                      <option>Requesting a Female Teacher</option>
                      <option>Hifz Program Inquiry</option>
                      <option>Family / Sibling Plan Pricing</option>
                      <option>General Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      {...register('message')}
                      placeholder="Share the student’s age, preferred days, time zone, and any goals."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#072119] dark:text-[#F0F7F3] mb-6">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
