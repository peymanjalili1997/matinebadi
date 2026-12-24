import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  onRequestConsultation: () => void;
}

export function AboutSection({ onRequestConsultation }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-20 lg:px-12">
          {/* Editorial Copy Column (Right in RTL) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ScrollReveal>
              <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">درباره من</p>
              <h2 className="text-balance mt-3 text-[clamp(1.65rem,3vw,2.55rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
                پشت هر تصمیم، یک تحلیل دقیق
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="mt-6 space-y-4 text-sm leading-[1.95] text-[#4E5A70] dark:text-[#98A2B6] sm:text-[0.98rem]">
              <p>
                من متین عبادی‌ام. تجربه‌ام در گرافیک و بازاریابی دیجیتال باعث شده
                به هر پروژه از دو زاویه نگاه کنم؛ اینکه چگونه توجه مخاطب را جلب
                کنیم و چگونه این توجه را به یک نتیجه ارزشمند برای کسب‌وکار تبدیل
                کنیم.
              </p>
              <p>
                قبل از شروع هر پروژه، کسب‌وکار، مخاطبان و چالش‌های آن را بررسی
                می‌کنم. سپس راهکار مناسب را طراحی و اجرا می‌کنم و در پایان، تأثیر
                تصمیم‌ها را با داده‌های واقعی می‌سنجم.
              </p>
            </ScrollReveal>

            {/* Numbered 01 / 02 / 03 hairline list */}
            <ScrollReveal delay={0.14}>
              <ul className="mt-8 divide-y divide-[#0B0E17]/[0.09] border-y border-[#0B0E17]/[0.09] dark:divide-white/[0.08] dark:border-white/[0.08]">
                <li className="flex items-center gap-5 py-4 text-sm text-[#1C2434] dark:text-[#EEF2FB]/90">
                  <span className="text-xs font-semibold text-[#2B4CB3] tabular-nums dark:text-[#8CA4E8]">۰۱</span>
                  <span>بررسی دقیق بازار، مخاطبان و چالش‌های واقعی پیش از طراحی راهکار</span>
                </li>
                <li className="flex items-center gap-5 py-4 text-sm text-[#1C2434] dark:text-[#EEF2FB]/90">
                  <span className="text-xs font-semibold text-[#2B4CB3] tabular-nums dark:text-[#8CA4E8]">۰۲</span>
                  <span>پیوند میان نگاه طراحی گرافیک و ساختار استراتژیک دیجیتال مارکتینگ</span>
                </li>
                <li className="flex items-center gap-5 py-4 text-sm text-[#1C2434] dark:text-[#EEF2FB]/90">
                  <span className="text-xs font-semibold text-[#2B4CB3] tabular-nums dark:text-[#8CA4E8]">۰۳</span>
                  <span>ارزیابی شفاف عملکرد کمپین‌ها بر اساس داده‌های واقعی کسب‌وکار</span>
                </li>
              </ul>
            </ScrollReveal>

            {/* Quiet summary meta line + CTAs */}
            <ScrollReveal delay={0.2}>
              <dl className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <dt className="text-[#647086] dark:text-[#6F798F]">عنوان</dt>
                  <dd className="font-semibold text-[#0B0E17] dark:text-white">استراتژیست دیجیتال مارکتینگ</dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="text-[#647086] dark:text-[#6F798F]">تمرکز</dt>
                  <dd className="font-semibold text-[#0B0E17] dark:text-white">رشد و تبدیل مخاطب</dd>
                </div>
              </dl>

              {/* Primary CTA + quiet text links */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="btn-white-primary inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer sm:w-auto sm:py-3"
                >
                  درخواست مشاوره
                </button>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center py-1 sm:flex sm:items-center sm:gap-6 sm:py-0">
                  <a
                    href="#services"
                    className="group inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-[#1C2434] hover:text-[#0B0E17] whitespace-nowrap dark:text-[#EEF2FB] dark:hover:text-white sm:py-0"
                  >
                    <span>مشاهده خدمات</span>
                    <ArrowLeft className="h-4 w-4 text-[#556075] transition-transform group-hover:-translate-x-1 dark:text-[#98A2B6]" />
                  </a>

                  <span
                    aria-hidden="true"
                    className="h-4 w-px bg-[#0B0E17]/[0.12] dark:bg-white/[0.12] sm:hidden"
                  />

                  <a
                    href="#process"
                    className="group inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-[#556075] hover:text-[#0B0E17] whitespace-nowrap dark:text-[#98A2B6] dark:hover:text-white sm:py-0"
                  >
                    <span>مسیر همکاری</span>
                    <ArrowLeft className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-x-1" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Monochrome Studio Portrait Column (Left in RTL) */}
          <ScrollReveal delay={0.12} y={34} className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-[440px]">
              {/* Soft sapphire backdrop haze */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[#2B4CB3]/12 blur-[95px] dark:bg-[#192E6D]/35"
              />
              <div className="relative aspect-[3/3.6] w-full overflow-hidden rounded-[2rem] border border-[#0B0E17]/[0.1] bg-[#141824] shadow-[0_20px_50px_rgba(11,14,23,0.14)] dark:border-white/[0.08] dark:bg-[#0B0E17] dark:shadow-none">
                <SmartImage
                  src={BRAND_INFO.aboutPortrait}
                  alt="پرتره استودیویی متین عبادی"
                  loading="lazy"
                  className="h-full w-full"
                  imgClassName="object-cover object-[50%_18%] grayscale-[0.7] contrast-[1.06] brightness-[0.95] dark:grayscale-[0.8] dark:contrast-[1.08] dark:brightness-[0.9]"
                />
                <div
                  aria-hidden="true"
                  className="book-portrait-fade pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090F]/90 via-[#07090F]/45 to-transparent dark:from-[#07090F] dark:via-[#07090F]/55"
                />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                  <div>
                    <p className="text-base font-bold text-white">{BRAND_INFO.fullName}</p>
                    <p className="mt-0.5 text-xs text-white/75 dark:text-[#98A2B6]">{BRAND_INFO.englishName}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
  );
}
