import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

interface FaqSectionProps {
  onRequestConsultation: () => void;
}

export function FaqSection({ onRequestConsultation }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <ScrollReveal>
              <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">سوالات متداول</p>
              <h2 className="text-balance mt-3 text-[clamp(1.55rem,2.6vw,2.2rem)] font-bold leading-[1.3] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
                پاسخ به پرسش‌های پرتکرار پیش از شروع همکاری
              </h2>
              <p className="mt-4 text-sm leading-[1.9] text-[#556075] dark:text-[#98A2B6]">
                اگر پرسش دیگری درباره شرایط کسب‌وکار یا نوع خدمات دارید، در فرم
                درخواست مشاوره بنویسید تا بررسی کنیم.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="btn-white-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  درخواست مشاوره
                </button>
              </div>
            </ScrollReveal>
          </div>

          <div className="divide-y divide-[#0B0E17]/[0.09] border-y border-[#0B0E17]/[0.09] dark:divide-white/[0.08] dark:border-white/[0.08] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <ScrollReveal key={item.id} delay={Math.min(idx * 0.05, 0.25)} y={18}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className="flex w-full items-center justify-between gap-4 py-6 text-right transition-colors hover:text-[#0B0E17] cursor-pointer dark:hover:text-white"
                  >
                    <span
                      className={`text-base font-medium leading-relaxed sm:text-lg ${
                        isOpen
                          ? 'text-[#0B0E17] dark:text-white'
                          : 'text-[#2A3347] dark:text-[#EEF2FB]/80'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#0B0E17] bg-[#0B0E17] text-white dark:border-white/60 dark:bg-white dark:text-[#07090F]'
                          : 'border-[#0B0E17]/20 text-[#556075] dark:border-white/15 dark:text-[#98A2B6]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${item.id}`}
                        role="region"
                        aria-label={item.question}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[66ch] pb-6 text-sm leading-[1.95] text-[#4E5A70] dark:text-[#98A2B6]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
