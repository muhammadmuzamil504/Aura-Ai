import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarCheck2, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';
import { COURSES, PRICING_PLANS, TEACHERS } from '@/src/data/mockData';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone or WhatsApp number'),
  studentAge: z.string().min(1, 'Please choose an age group'),
  courseOrPlan: z.string().min(1, 'Please select a course or plan'),
  teacherGender: z.enum(['No preference', 'Female teacher', 'Male teacher']),
  timezone: z.string().min(1, 'Please select a timezone'),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingModal() {
  const { bookingModal, closeBookingModal, addEnrollment, pushToast } = useApp();
  const [submittedItem, setSubmittedItem] = React.useState<string | null>(null);

  const defaultSelection =
    bookingModal.preselectedName ||
    (bookingModal.type === 'plan' ? PRICING_PLANS[1].name : COURSES[0].title);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      studentAge: 'Child (Ages 3–12)',
      courseOrPlan: defaultSelection,
      teacherGender: 'No preference',
      timezone: 'PKT (Pakistan, UTC+5)',
      notes: '',
    },
  });

  useEffect(() => {
    if (bookingModal.open) {
      setSubmittedItem(null);
      reset({
        fullName: '',
        email: '',
        phone: '',
        studentAge: 'Child (Ages 3–12)',
        courseOrPlan:
          bookingModal.preselectedName ||
          (bookingModal.type === 'plan' ? PRICING_PLANS[1].name : COURSES[0].title),
        teacherGender: 'No preference',
        timezone: 'PKT (Pakistan, UTC+5)',
        notes: '',
      });
    }
  }, [bookingModal, reset]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bookingModal.open) closeBookingModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingModal.open, closeBookingModal]);

  const onSubmit = async (values: BookingFormValues) => {
    await new Promise((r) => setTimeout(r, 450));
    addEnrollment({
      itemName: values.courseOrPlan,
      type: bookingModal.type,
      detail: `${values.fullName} · ${values.studentAge} · ${values.timezone} (${values.teacherGender})`,
    });
    setSubmittedItem(values.courseOrPlan);
    pushToast({
      title: 'Trial request saved locally',
      description: `Demo booking logged for ${values.courseOrPlan}. No external message was sent.`,
      variant: 'success',
    });
  };

  const titleMap = {
    trial: 'Book a Free Trial Class',
    course: 'Enroll in Course',
    teacher: 'Request a Class with Teacher',
    plan: 'Select Monthly Plan',
  };

  return (
    <AnimatePresence>
      {bookingModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBookingModal}
            className="absolute inset-0 bg-[#041A13]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-white dark:bg-[#0D201A] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#DCE7E1] dark:border-[#1F3D33] flex items-start justify-between gap-4">
              <div>
                <h2
                  id="booking-modal-title"
                  className="text-xl font-bold text-[#0E1F19] dark:text-[#EAF3EE]"
                >
                  {titleMap[bookingModal.type]}
                </h2>
                <p className="text-xs text-[#546B61] dark:text-[#9BB5AA] mt-1">
                  Frontend demo form — submissions are stored locally in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={closeBookingModal}
                className="p-2 rounded-lg text-[#546B61] hover:bg-[#ECF4F0] dark:text-[#9BB5AA] dark:hover:bg-[#163128] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {submittedItem ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#ECF4F0] dark:bg-[#17352B] flex items-center justify-center text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0E1F19] dark:text-[#EAF3EE]">
                    Request Recorded Successfully
                  </h3>
                  <p className="text-sm text-[#4C645A] dark:text-[#A6BEB3] max-w-md mx-auto leading-relaxed">
                    Your simulated request for{' '}
                    <span className="font-semibold text-[#0E1F19] dark:text-white">
                      {submittedItem}
                    </span>{' '}
                    has been added to your local notification feed and browser history. No real
                    booking or payment was processed.
                  </p>
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Full Name
                      </label>
                      <input
                        {...register('fullName')}
                        placeholder="e.g. Ayesha Salman"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.fullName.message}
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

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        WhatsApp / Phone
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] tabular-nums focus:border-emerald-700 focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Student Age Group
                      </label>
                      <select
                        {...register('studentAge')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      >
                        <option>Child (Ages 3–12)</option>
                        <option>Teenager (Ages 13–19)</option>
                        <option>Adult (Ages 20–40)</option>
                        <option>Senior Learner (40+)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        {bookingModal.type === 'teacher'
                          ? 'Selected Teacher'
                          : bookingModal.type === 'plan'
                          ? 'Selected Plan'
                          : 'Preferred Course'}
                      </label>
                      <select
                        {...register('courseOrPlan')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      >
                        {bookingModal.type === 'teacher'
                          ? TEACHERS.map((t) => (
                              <option key={t.id} value={t.name}>
                                {t.name}
                              </option>
                            ))
                          : bookingModal.type === 'plan'
                          ? PRICING_PLANS.map((p) => (
                              <option key={p.id} value={p.name}>
                                {p.name}
                              </option>
                            ))
                          : COURSES.map((c) => (
                              <option key={c.id} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                        Teacher Preference
                      </label>
                      <select
                        {...register('teacherGender')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                      >
                        <option value="No preference">No preference</option>
                        <option value="Female teacher">Female teacher</option>
                        <option value="Male teacher">Male teacher</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Time Zone
                    </label>
                    <select
                      {...register('timezone')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none"
                    >
                      <option>PKT (Pakistan, UTC+5)</option>
                      <option>GST (UAE / Gulf, UTC+4)</option>
                      <option>GMT / BST (United Kingdom)</option>
                      <option>CET (Europe, UTC+1)</option>
                      <option>EST (US / Canada East)</option>
                      <option>PST (US / Canada West)</option>
                      <option>AEST (Australia East)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#233830] dark:text-[#CBE0D6] mb-1.5">
                      Learning Goals (Optional)
                    </label>
                    <textarea
                      rows={2}
                      {...register('notes')}
                      placeholder="Preferred days, current reading level, or notes for the teacher"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] bg-white dark:bg-[#091813] text-sm text-[#0E1F19] dark:text-[#EAF3EE] focus:border-emerald-700 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeBookingModal}
                      className="px-4 py-2.5 rounded-lg border border-[#C9D8D0] dark:border-[#24463A] text-sm font-medium text-[#2A4037] dark:text-[#B9CFC5] hover:bg-[#ECF4F0] dark:hover:bg-[#152F26] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-gradient text-white text-sm font-semibold hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
                    >
                      <CalendarCheck2 className="w-4 h-4" />
                      {isSubmitting ? 'Saving...' : 'Confirm Demo Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
