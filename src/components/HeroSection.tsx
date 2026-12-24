import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/siteContent';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onRequestConsultation: () => void;
}

export function HeroSection({ onRequestConsultation }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-item]', {
        y: 22,
        opacity: 0,
        duration: 1.25,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F7F8FA] dark:bg-[#07090F]"
    >
      {/* Subtle sapphire atmospheric corner wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-[520px] w-[520px] rounded-full bg-[#2B4CB3]/10 blur-[120px] dark:bg-[#142559]/55 dark:blur-[130px]"
      />

      {/* Full-bleed diagonal monochrome portrait on Left side (RTL mirror of reference) */}
      <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[54%]">
        <div className="hero-diagonal-clip relative h-full w-full overflow-hidden bg-[#EAEEF5] dark:bg-[#0A0D16]">
          <SmartImage
            src={BRAND_INFO.heroPortrait}
            alt="پرتره سیاه‌وسفید متین عبادی، استراتژیست و مشاور دیجیتال مارکتینگ"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full"
            imgClassName="object-cover object-[50%_18%] grayscale contrast-[1.06] brightness-[0.98] dark:contrast-[1.12] dark:brightness-[0.86]"
          />
          {/* Subtle edge/bottom blend into canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#F7F8FA] via-transparent to-[#F7F8FA]/35 dark:from-[#07090F] dark:via-transparent dark:to-[#07090F]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F7F8FA]/70 via-[#F7F8FA]/20 to-transparent dark:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F7F8FA]/65 to-transparent dark:from-[#07090F]/60"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-5 px-6 pb-10 pt-20 sm:gap-8 sm:px-10 sm:pb-14 sm:pt-24 lg:grid-cols-12 lg:py-28 lg:px-12">
        {/* Mobile/Tablet Monochrome Portrait */}
        <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[380px] lg:hidden">
          <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-3xl bg-[#EAEEF5] sm:aspect-[4/4.2] dark:bg-[#0A0D16]">
            <SmartImage
              src={BRAND_INFO.heroPortrait}
              alt="پرتره سیاه‌وسفید متین عبادی، استراتژیست و مشاور دیجیتال مارکتینگ"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full"
              imgClassName="object-cover object-[50%_15%] grayscale contrast-[1.05] brightness-[0.98] dark:contrast-[1.1] dark:brightness-[0.88]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F7F8FA] via-[#F7F8FA]/45 to-transparent dark:from-[#07090F] dark:via-[#07090F]/55"
            />
          </div>
        </div>

        {/* Copy Column (Right in RTL) */}
        <div className="flex flex-col items-start lg:col-span-6 lg:pl-8">
          <p
            data-hero-item
            className="mb-3 text-[0.8125rem] font-medium text-[#556075] sm:mb-5 dark:text-[#98A2B6]"
          >
            {BRAND_INFO.title}
          </p>

          <h1
            data-hero-item
            className="text-balance text-[clamp(1.85rem,4.1vw,3.6rem)] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B0E17] dark:text-white"
          >
            {BRAND_INFO.fullName}
          </h1>

          <p
            data-hero-item
            className="mt-3 text-[22px] font-semibold leading-[1.45] tracking-normal text-[#2A3347] sm:mt-4 dark:text-[#EEF2FB]/90"
          >
            <span>از تحلیل تا خلق،</span>{' '}
            <span className="text-[#3E4960] dark:text-[#EEF2FB]/85">
              از خلق تا تأثیر
            </span>
          </p>

          <p
            data-hero-item
            className="mt-4 max-w-[48ch] text-[0.9rem] leading-[1.82] text-[#556075] sm:mt-6 sm:text-[1.0625rem] sm:leading-[1.9] dark:text-[#98A2B6]"
          >
            با تحلیل دقیق کسب‌وکار، طراحی استراتژی و اجرای کمپین‌های هدفمند، به
            برندها کمک می‌کنم مخاطبان مناسب خود را پیدا کنند و فرصت‌های بیشتری
            برای فروش بسازند.
          </p>

          <div
            data-hero-item
            className="mt-6 flex flex-wrap items-center gap-5 sm:mt-9 sm:gap-6"
          >
            <button
              type="button"
              onClick={onRequestConsultation}
              className="btn-white-primary inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              درخواست مشاوره
            </button>

            <a
              href="#about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B0E17] transition-colors hover:text-[#2B4CB3] whitespace-nowrap shrink-0 dark:text-[#EEF2FB] dark:hover:text-white"
            >
              <span>آشنایی با متین</span>
              <ArrowLeft className="h-4 w-4 text-[#556075] transition-transform group-hover:-translate-x-1 group-hover:text-[#2B4CB3] dark:text-[#98A2B6] dark:group-hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
