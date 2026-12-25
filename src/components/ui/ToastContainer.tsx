import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useApp } from '@/src/hooks/useAppState';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon =
            toast.variant === 'success'
              ? CheckCircle2
              : toast.variant === 'error'
              ? AlertCircle
              : Info;
          const iconColor =
            toast.variant === 'success'
              ? 'text-emerald-700 dark:text-emerald-400'
              : toast.variant === 'error'
              ? 'text-rose-700 dark:text-rose-400'
              : 'text-teal-700 dark:text-teal-400';

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto bg-white dark:bg-[#0F241D] border border-[#DCE7E1] dark:border-[#1F3D33] rounded-xl shadow-lg p-4 flex items-start gap-3"
              role="status"
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EAF3EE]">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-xs text-[#4C645A] dark:text-[#9BB5AA] mt-0.5 leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="p-1 text-[#5E746B] hover:text-[#0E1F19] dark:text-[#9BB5AA] dark:hover:text-white rounded-md transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
