/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from '@/src/hooks/useAppState';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { BookingModal } from '@/src/components/ui/BookingModal';
import { ToastContainer } from '@/src/components/ui/ToastContainer';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { CoursesPage } from '@/src/pages/CoursesPage';
import { TeachersPage } from '@/src/pages/TeachersPage';
import { PricingPage } from '@/src/pages/PricingPage';
import { AuthPage } from '@/src/pages/AuthPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { DashboardShell } from '@/src/components/dashboard/DashboardShell';

function AppShell() {
  const { route } = useApp();

  if (route === 'dashboard') {
    return (
      <>
        <DashboardShell />
        <BookingModal />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF8] dark:bg-[#071410] text-[#0E1F19] dark:text-[#EAF3EE]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === 'home' && <HomePage />}
            {route === 'about' && <AboutPage />}
            {route === 'courses' && <CoursesPage />}
            {route === 'teachers' && <TeachersPage />}
            {route === 'pricing' && <PricingPage />}
            {route === 'auth' && <AuthPage />}
            {route === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <BookingModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppShell />
      </AppProvider>
    </MotionConfig>
  );
}
