import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft } from 'lucide-react';
import {
  SERVICES,
  TARGET_AUDIENCES,
  type ConsultationServiceOption,
} from '../data/siteContent';
import { toPersianDigits } from '../utils/persian';

gsap.registerPlugin(ScrollTrigger);

interface TargetAudienceSectionProps {
  onSelectServiceForConsultation: (service: ConsultationServiceOption) => void;
}

const TOTAL_AUDIENCES_FA = toPersianDigits(String(TARGET_AUDIENCES.length).padStart(2, '0'));

export function TargetAudienceSection({
  onSelectServiceForConsultation,
}: TargetAudienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        // In dir="rtl", items flow right → left, so positive +x pulls left-side items rightward into view.
        const tween = gsap.to(track, {
          x: () => getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.65,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), Math.round(window.innerHeight * 0.85))}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) {
                progressBar.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                TARGET_AUDIENCES.length - 1,
                Math.max(0, Math.round(self.progress * (TARGET_AUDIENCES.length - 1)))
              );
              setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;
      }, section);

      const handleFontsReady = () => {
        ScrollTrigger.refresh();
      };

      if (document.fonts?.ready) {
        document.fonts.ready.then(handleFontsReady).catch(() => {});
      }

      return () => {
        triggerRef.current = null;
        if (progressBar) {
          progressBar.style.transform = 'scaleX(0)';
        }
        gsap.set(track, { clearProps: 'transform' });
        ctx.revert();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleJumpToAudience = (index: number) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st) {
      const ratio =
        TARGET_AUDIENCES.length > 1 ? index / (TARGET_AUDIENCES.length - 1) : 0;
      const targetScrollY = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
      return;
    }

    // Mobile / reduced-motion fallback: smoothly scroll the card inside the horizontal strip
    const card = trackRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const activeNumberFa = toPersianDigits(String(activeIndex + 1).padStart(2, '0'));

  return (
    <section
      id="audience"
      ref={sectionRef}
      data-active-audience={TARGET_AUDIENCES[activeIndex]?.id}
      className="relative flex flex-col justify-center overflow-x-clip border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-20 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] lg:min-h-[100svh] lg:py-0 lg:pt-24 lg:pb-12"
    >
      {/* Subtle sapphire atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#2B4CB3]/[0.06] blur-[140px] dark:bg-[#172A66]/20"
      />

      <div className="relative z-10 w-full">
        {/* Header & Live Horizontal Progress Indicator */}
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">مخاطبان هدف</p>
              <h2 className="text-balance mt-3 text-[clamp(1.6rem,3vw,2.55rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
                این خدمات برای چه کسانی مناسب است؟
              </h2>
              <p className="mt-3 max-w-[56ch] text-sm leading-[1.85] text-[#556075] dark:text-[#98A2B6] lg:hidden">
                برای مشاهده هر گروه و رویکرد پیشنهادی، کارت‌ها را به چپ و راست بکشید.
              </p>
            </div>

            <div className="hidden lg:flex lg:min-w-[260px] lg:flex-col lg:items-end lg:gap-3">
              <div className="flex items-center gap-2 text-xs text-[#556075] dark:text-[#98A2B6]">
                <span>برای مرور افقی اسکرول کنید</span>
                <span aria-hidden="true" className="text-[#0B0E17]/25 dark:text-white/25">·</span>
                <span className="font-semibold text-[#0B0E17] tabular-nums dark:text-white">
                  {activeNumberFa} / {TOTAL_AUDIENCES_FA}
                </span>
              </div>
              <div className="h-px w-full overflow-hidden bg-[#0B0E17]/[0.12] dark:bg-white/[0.12]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-right bg-[#0B0E17] dark:bg-white"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Showcase Viewport (pinned scroll on lg+, swipe-snap on mobile/tablet) */}
        <div
          ref={viewportRef}
          className="mt-12 overflow-x-auto pb-4 lg:mt-14 lg:overflow-visible lg:pb-0"
        >
          <div
            ref={trackRef}
            data-testid="audience-track"
            className="flex w-max snap-x snap-mandatory gap-8 px-6 sm:px-10 lg:snap-none lg:gap-12 lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))]"
          >
            {TARGET_AUDIENCES.map((item, idx) => {
              const indexFa = toPersianDigits(String(idx + 1).padStart(2, '0'));
              const recommendedLabel =
                SERVICES.find((s) => s.id === item.recommendedService)?.shortTitle ??
                'استراتژی دیجیتال مارکتینگ';
              const isActive = idx === activeIndex;

              return (
                <article
                  key={item.id}
                  data-audience-card={item.id}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) return;
                    setActiveIndex(idx);
                  }}
                  className={`group flex w-[84vw] max-w-[420px] shrink-0 snap-center flex-col justify-between border-r pr-6 pl-2 py-2 transition-colors duration-300 sm:pr-8 lg:w-[min(44vw,540px)] lg:max-w-none lg:pr-10 lg:pl-4 ${
                    isActive
                      ? 'border-[#0B0E17]/45 dark:border-white/45'
                      : 'border-[#0B0E17]/[0.12] hover:border-[#0B0E17]/28 dark:border-white/[0.1] dark:hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`text-[clamp(2.5rem,4.4vw,3.75rem)] font-bold leading-none tracking-tight tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#0B0E17] dark:text-white'
                            : 'text-[#0B0E17]/22 dark:text-white/35'
                        }`}
                      >
                        {indexFa}
                      </span>
                      <span className="text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8]">
                        پیشنهاد: {recommendedLabel}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B0E17] dark:text-white sm:text-2xl">
                      {item.label}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-[1.85] text-[#1C2434] dark:text-[#EEF2FB]/88 sm:text-[0.98rem]">
                      {item.headline}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-[#647086] dark:text-[#6F798F]">چالش رایج</p>
                        <p className="mt-2 text-xs leading-[1.9] text-[#556075] dark:text-[#98A2B6] sm:text-sm">
                          {item.challenge}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#647086] dark:text-[#6F798F]">رویکرد من</p>
                        <p className="mt-2 text-xs leading-[1.9] text-[#1C2434] dark:text-[#EEF2FB]/85 sm:text-sm">
                          {item.approach}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectServiceForConsultation(item.recommendedService)
                      }
                      className="group/btn inline-flex items-center gap-2 text-sm font-medium text-[#0B0E17] transition-opacity hover:opacity-75 cursor-pointer dark:text-white dark:hover:opacity-80"
                    >
                      <span>گفت‌وگو درباره مسیر مناسب {item.label}</span>
                      <ArrowLeft className="h-4 w-4 text-[#556075] transition-transform group-hover/btn:-translate-x-1 group-hover/btn:text-[#0B0E17] dark:text-[#98A2B6] dark:group-hover/btn:text-white" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Audience Index Strip */}
        <div className="mx-auto mt-8 hidden max-w-[1320px] px-6 sm:px-10 lg:block lg:px-12">
          <div className="grid grid-cols-5 gap-4 border-t border-[#0B0E17]/[0.09] pt-4 dark:border-white/[0.08]">
            {TARGET_AUDIENCES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const indexFa = toPersianDigits(String(idx + 1).padStart(2, '0'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJumpToAudience(idx)}
                  className={`flex items-center gap-2.5 text-right text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'font-semibold text-[#0B0E17] dark:text-white'
                      : 'text-[#647086] hover:text-[#0B0E17] dark:text-[#6F798F] dark:hover:text-[#EEF2FB]'
                  }`}
                >
                  <span
                    className={`tabular-nums ${
                      isSelected
                        ? 'text-[#2B4CB3] dark:text-[#8CA4E8]'
                        : 'text-[#647086]/70 dark:text-[#6F798F]/70'
                    }`}
                  >
                    {indexFa}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
