import { STATS_ITEMS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

export function StatsSection() {
  return (
    <section
      id="stats"
      aria-label="آمار و دستاوردها"
      className="subtle-starfield relative border-t border-[#0B0E17]/[0.07] bg-[#F7F8FA] py-20 sm:py-24 lg:py-28 dark:border-white/[0.06] dark:bg-[#07090F]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-0">
          {STATS_ITEMS.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.14}
              className={`${
                idx < STATS_ITEMS.length - 1
                  ? 'border-[#0B0E17]/[0.1] md:border-l dark:border-white/[0.08]'
                  : ''
              } ${
                idx === 0
                  ? 'md:pl-10'
                  : idx === 1
                    ? 'md:px-10'
                    : 'md:pr-10'
              }`}
            >
              <p className="inline-flex items-start gap-1 text-[clamp(2.9rem,5.4vw,4.65rem)] font-bold leading-none tracking-tight text-[#0B0E17] tabular-nums dark:text-white">
                <span>{item.number}</span>
                {item.suffix && (
                  <span className="mt-1 text-[0.58em] font-semibold text-[#2B4CB3] dark:text-[#8CA4E8]">
                    {item.suffix}
                  </span>
                )}
              </p>
              <p className="mt-4 text-sm font-semibold text-[#0B0E17] sm:text-[0.95rem] dark:text-[#EEF2FB]">
                {item.label}
              </p>
              <p className="mt-2 max-w-[34ch] text-xs leading-[1.85] text-[#556075] sm:text-sm dark:text-[#98A2B6]">
                {item.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
