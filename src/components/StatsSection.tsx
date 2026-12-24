import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { STATS_ITEMS } from '../data/siteContent';
import { toEnglishDigits, toPersianDigits } from '../utils/persian';
import { ScrollReveal } from './ScrollReveal';

interface CountUpNumberProps {
  value: string;
  delayMs?: number;
  durationMs?: number;
}

function CountUpNumber({
  value,
  delayMs = 0,
  durationMs = 2000,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const parsedTarget = Number(toEnglishDigits(value).replace(/[^\d.-]/g, ''));
  const isNumeric = Number.isFinite(parsedTarget) && parsedTarget > 0;
  const [displayValue, setDisplayValue] = useState<string>(
    isNumeric ? toPersianDigits(0) : value
  );

  useEffect(() => {
    if (!isNumeric) {
      setDisplayValue(value);
      return;
    }

    if (prefersReducedMotion) {
      setDisplayValue(toPersianDigits(parsedTarget));
      return;
    }

    if (!isInView) return;

    let rafId = 0;
    let startTime: number | null = null;
    const timeoutId = window.setTimeout(() => {
      const step = (timestamp: number) => {
        if (startTime === null) {
          startTime = timestamp;
        }
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth ease-out cubic for a calm deceleration into the final number
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(parsedTarget * eased);
        setDisplayValue(toPersianDigits(current));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(toPersianDigits(parsedTarget));
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [delayMs, durationMs, isInView, isNumeric, parsedTarget, prefersReducedMotion, value]);

  return (
    <span ref={ref} aria-hidden="true">
      {displayValue}
    </span>
  );
}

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
              <p
                data-stat-value={item.id}
                aria-label={`${item.number}${item.suffix ?? ''}`}
                className="inline-flex items-start gap-1 text-[clamp(2.9rem,5.4vw,4.65rem)] font-bold leading-none tracking-tight text-[#0B0E17] tabular-nums dark:text-white"
              >
                <CountUpNumber
                  value={item.number}
                  delayMs={idx * 180}
                  durationMs={2000}
                />
                {item.suffix && (
                  <span
                    aria-hidden="true"
                    className="mt-1 text-[0.58em] font-semibold text-[#2B4CB3] dark:text-[#8CA4E8]"
                  >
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
