import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ABOUT_PILLARS, PROCESS_STAGES } from '../data/siteContent';
import { clamp } from '../utils/persian';
import { ScrollReveal } from './ScrollReveal';

interface SignatureProcessSectionProps {
  onRequestConsultation: () => void;
}

const TOTAL_CHAPTERS = PROCESS_STAGES.length + 1;

export function SignatureProcessSection({
  onRequestConsultation,
}: SignatureProcessSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const thresholdsRef = useRef<number[]>([0, 0.34, 0.68, 0.94]);

  const [reachedCount, setReachedCount] = useState<number>(1);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [railHeight, setRailHeight] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 64%', 'end 74%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 24,
    mass: 0.85,
    restDelta: 0.001,
  });

  const railProgress = isDesktop ? smoothProgress : scrollYProgress;

  const measureNodeThresholds = useCallback(() => {
    const firstDot = nodeRefs.current[0];
    const lastDot = nodeRefs.current[TOTAL_CHAPTERS - 1];
    if (!firstDot || !lastDot) return;

    const firstCenter = firstDot.getBoundingClientRect().top + firstDot.getBoundingClientRect().height * 0.5;
    const lastCenter = lastDot.getBoundingClientRect().top + lastDot.getBoundingClientRect().height * 0.5;
    const span = Math.max(1, lastCenter - firstCenter);

    setRailHeight(Math.round(span));

    const measured = Array.from({ length: TOTAL_CHAPTERS }, (_, idx) => {
      const dot = nodeRefs.current[idx];
      if (!dot) return idx / (TOTAL_CHAPTERS - 1);
      const dotRect = dot.getBoundingClientRect();
      const centerOffset = dotRect.top + dotRect.height * 0.5 - firstCenter;
      return clamp(centerOffset / span, 0, 1);
    });

    thresholdsRef.current = measured;
  }, []);

  useEffect(() => {
    measureNodeThresholds();
    window.addEventListener('resize', measureNodeThresholds);
    const rafId = window.requestAnimationFrame(measureNodeThresholds);
    return () => {
      window.removeEventListener('resize', measureNodeThresholds);
      window.cancelAnimationFrame(rafId);
    };
  }, [measureNodeThresholds]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const thresholds = thresholdsRef.current;
    let reached = 0;
    let active = 0;

    for (let i = 0; i < thresholds.length; i += 1) {
      if (latest >= thresholds[i] - 0.025) {
        reached = i + 1;
        active = i;
      }
    }

    setReachedCount((prev) => (prev === Math.max(1, reached) ? prev : Math.max(1, reached)));
    setActiveChapter((prev) => (prev === active ? prev : active));
  });

  const activeStageId =
    activeChapter >= PROCESS_STAGES.length
      ? 'next'
      : PROCESS_STAGES[activeChapter]?.id ?? 'analysis';

  return (
    <section
      id="process"
      data-active-stage={activeStageId}
      className="dark subtle-starfield relative overflow-x-clip border-t border-white/[0.06] bg-[#07090F] py-24 text-[#EEF2FB] transition-colors duration-300 sm:py-32 lg:py-40"
    >
      {/* Ambient sapphire light rendered as a lightweight radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_92%_86%,rgba(28,56,140,0.28)_0%,rgba(7,9,15,0)_74%)] md:bg-[radial-gradient(ellipse_55%_48%_at_92%_86%,rgba(28,56,140,0.34)_0%,rgba(16,32,82,0.14)_45%,rgba(7,9,15,0)_78%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        {/* Section header */}
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">مسیر همکاری</p>
          <h2 className="text-balance mt-3 text-[clamp(1.75rem,3.4vw,2.9rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[#0B0E17] dark:text-white">
            از تحلیل تا خلق،
            <span className="block">از خلق تا تأثیر</span>
          </h2>
          <p className="mt-5 max-w-[54ch] text-sm leading-[1.9] text-[#556075] dark:text-[#98A2B6] sm:text-base">
            هر پروژه بدون حدس و گمان و با عبور از سه مرحله دقیق طراحی، اجرا و
            ارزیابی می‌شود.
          </p>
        </ScrollReveal>

        {/* Scroll-linked Vertical Timeline (mirrored to Right side for RTL) */}
        <div
          ref={timelineRef}
          className="relative mt-16 sm:mt-20 lg:mt-24"
        >
          {/* Continuous vertical hairline track + animated glowing progress rail */}
          <div
            ref={railRef}
            aria-hidden="true"
            style={railHeight ? { height: `${railHeight}px` } : undefined}
            className="pointer-events-none absolute right-[11px] top-[16px] w-[1.5px] bg-[#0B0E17]/[0.14] dark:bg-white/[0.12] sm:right-[13px] sm:top-[17px]"
          >
            <motion.div
              data-testid="process-progress-rail"
              style={{ scaleY: railProgress, transformOrigin: 'top center' }}
              className="h-full w-full will-change-transform bg-gradient-to-b from-[#8CA4E8] via-white to-white md:shadow-[0_0_16px_rgba(255,255,255,0.65),0_0_28px_rgba(140,164,232,0.55)]"
            />
          </div>

          <ol className="space-y-24 sm:space-y-32 lg:space-y-36">
            {PROCESS_STAGES.map((stage, idx) => {
              const pillar = ABOUT_PILLARS[idx];
              const isReached = idx < reachedCount;
              const isCurrent = activeChapter === idx;

              return (
                <li
                  key={stage.id}
                  data-chapter-reached={isReached ? 'true' : 'false'}
                  className="relative grid grid-cols-1 gap-8 pr-11 sm:pr-14 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pr-16"
                >
                  {/* Circle node anchored right on the vertical rail */}
                  <span
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className={`absolute right-[6px] top-[10px] z-10 h-3 w-3 rounded-full border transition-[transform,background-color,border-color] duration-500 sm:right-[8px] sm:top-[11px] md:transition-all md:duration-700 ${
                      isReached
                        ? 'scale-110 border-white bg-white ring-4 ring-[#8CA4E8]/25 md:ring-0 md:shadow-[0_0_14px_rgba(255,255,255,0.9),0_0_30px_rgba(140,164,232,0.6)]'
                        : 'border-white/30 bg-[#07090F]'
                    }`}
                  />

                  {/* Main chapter text */}
                  <div
                    className={`transition-opacity duration-500 md:duration-1000 lg:col-span-7 ${
                      isCurrent
                        ? 'opacity-100'
                        : isReached
                          ? 'opacity-85'
                          : 'opacity-45'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3.5 text-xs tracking-wider sm:text-[0.8rem]">
                      <span
                        className={`font-semibold tabular-nums transition-colors duration-700 ${
                          isReached
                            ? 'text-[#0B0E17] dark:text-white'
                            : 'text-[#647086] dark:text-[#6F798F]'
                        }`}
                      >
                        {stage.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[#0B0E17]/[0.18] dark:bg-white/[0.16]"
                      />
                      <span className="font-latin text-[#556075] dark:text-[#98A2B6]">
                        {stage.englishLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[clamp(1.65rem,3.1vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B0E17] dark:text-white">
                      {stage.title}
                    </h3>

                    <p className="mt-4 max-w-[48ch] text-sm leading-[1.95] text-[#3E495E] dark:text-[#B8C2D6] sm:text-base">
                      {stage.description}
                    </p>

                    <p className="mt-5 text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8] sm:text-sm">
                      خروجی مرحله: <span className="text-[#1C2434] dark:text-[#EEF2FB]/85">{stage.deliverable}</span>
                    </p>
                  </div>

                  {/* Merged thinking pillar on opposite side */}
                  {pillar && (
                    <div
                      className={`border-r pr-5 transition-[opacity,border-color] duration-500 md:duration-1000 lg:col-span-5 lg:mt-10 lg:pr-8 ${
                        isCurrent
                          ? 'border-white/35 opacity-100'
                          : isReached
                            ? 'border-white/[0.1] opacity-80'
                            : 'border-white/[0.1] opacity-40'
                      }`}
                    >
                      <p className="text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8]">
                        رویکرد کلیدی
                      </p>
                      <h4 className="mt-2 text-lg font-semibold text-[#0B0E17] dark:text-white">
                        {pillar.title}
                      </h4>
                      <p className="mt-2.5 max-w-[38ch] text-sm leading-[1.9] text-[#556075] dark:text-[#98A2B6]">
                        {pillar.description}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}

            {/* Final CTA Chapter */}
            <li
              data-chapter-reached={reachedCount >= TOTAL_CHAPTERS ? 'true' : 'false'}
              className="relative pr-11 pt-4 sm:pr-14 lg:pr-16"
            >
              <span
                ref={(el) => {
                  nodeRefs.current[PROCESS_STAGES.length] = el;
                }}
                aria-hidden="true"
                className={`absolute right-[6px] top-[26px] z-10 h-3 w-3 rounded-full border transition-[transform,background-color,border-color] duration-500 sm:right-[8px] sm:top-[27px] md:transition-all md:duration-700 ${
                  reachedCount >= TOTAL_CHAPTERS
                    ? 'scale-110 border-white bg-white ring-4 ring-[#8CA4E8]/30 md:ring-0 md:shadow-[0_0_16px_rgba(255,255,255,0.95),0_0_34px_rgba(140,164,232,0.65)]'
                    : 'border-white/30 bg-[#07090F]'
                }`}
              />

              <div
                className={`transition-opacity duration-500 md:duration-1000 ${
                  reachedCount >= TOTAL_CHAPTERS ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <div className="flex items-center gap-3.5 text-xs tracking-wider sm:text-[0.8rem]">
                  <span
                    className={`font-semibold tabular-nums transition-colors duration-700 ${
                      reachedCount >= TOTAL_CHAPTERS
                        ? 'text-[#0B0E17] dark:text-white'
                        : 'text-[#647086] dark:text-[#6F798F]'
                    }`}
                  >
                    ۰۴
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-3 w-px bg-[#0B0E17]/[0.18] dark:bg-white/[0.16]"
                  />
                  <span className="font-latin text-[#556075] dark:text-[#98A2B6]">Next</span>
                </div>

                <h3 className="mt-4 text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B0E17] dark:text-white">
                  نوبت کسب‌وکار شما
                </h3>

                <p className="mt-4 max-w-[46ch] text-sm leading-[1.9] text-[#3E495E] dark:text-[#B8C2D6] sm:text-base">
                  تصمیم بعدی بازاریابی کسب‌وکارتان را بر پایه تحلیل دقیق و مسیر روشن
                  شروع کنیم.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={onRequestConsultation}
                    className="btn-white-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    درخواست مشاوره
                  </button>

                  <a
                    href="#services"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2434] transition-colors hover:text-[#0B0E17] whitespace-nowrap dark:text-[#EEF2FB] dark:hover:text-white"
                  >
                    <span>مشاهده خدمات</span>
                    <ArrowLeft className="h-4 w-4 text-[#556075] transition-transform group-hover:-translate-x-1 dark:text-[#98A2B6]" />
                  </a>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
