import { TESTIMONIALS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        <ScrollReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">نظرات مشتریان</p>
            <h2 className="text-balance mt-3 text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
              تجربه همراهی از نگاه کارفرمایان
            </h2>
          </div>
          <p className="text-xs text-[#647086] dark:text-[#6F798F]">
            نمونه متن نمایشی — آماده جایگزینی با نظرات واقعی
          </p>
        </ScrollReveal>

        {/* Ultra-minimal 3-column editorial quotes with right-side hairline only */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.14}
              className="flex h-full flex-col justify-between border-r border-[#0B0E17]/[0.14] pr-6 transition-colors duration-300 hover:border-[#0B0E17]/40 dark:border-white/[0.12] dark:hover:border-white/35 sm:pr-7"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block text-3xl font-bold leading-none text-[#2B4CB3]/75 dark:text-[#8CA4E8]/70"
                >
                  «
                </span>
                <blockquote className="mt-4 text-[0.95rem] leading-[1.95] text-[#1C2434] dark:text-[#EEF2FB]/88 sm:text-[0.98rem]">
                  {item.quote}
                </blockquote>
              </div>

              <footer className="mt-8 pt-4">
                <p className="text-sm font-semibold text-[#0B0E17] dark:text-white">{item.author}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#556075] dark:text-[#98A2B6]">
                  <span>{item.role}</span>
                  <span aria-hidden="true" className="text-[#0B0E17]/25 dark:text-white/25">
                    ·
                  </span>
                  <span className="text-[#2B4CB3] dark:text-[#8CA4E8]/85">{item.context}</span>
                </p>
              </footer>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
