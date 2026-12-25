import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FaqItem } from '@/src/types';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#DCE7E1] dark:divide-[#1F3D33] border-y border-[#DCE7E1] dark:border-[#1F3D33]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-offset-0"
            >
              <div>
                <span className="block text-base sm:text-[17px] font-semibold text-[#0E1F19] dark:text-[#EAF3EE] group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                  {item.question}
                </span>
                <span className="block text-xs text-[#647B71] dark:text-[#8DA89C] mt-1">
                  {item.category}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#4C645A] dark:text-[#9BB5AA] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-emerald-800 dark:text-emerald-300' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#425A50] dark:text-[#B4C9BF] max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
