import { ArrowUpLeft } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/siteContent';
import { ContactChannelIcon } from './ContactChannelIcon';
import { ScrollReveal } from './ScrollReveal';

interface ConsultationSectionProps {
  onOpenConsultation: () => void;
}

export function ConsultationSection({
  onOpenConsultation,
}: ConsultationSectionProps) {
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className="relative overflow-x-clip border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] sm:py-28 lg:py-36"
    >
      {/* Subtle atmospheric sapphire wash clipped independently so position:sticky works */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-[-6%] h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#2B4CB3]/[0.06] blur-[140px] dark:bg-[#192F73]/25" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Editorial Intro & Modal Trigger Column (Right in RTL — sticky like FAQ) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal>
              <p className="text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8]">
                ارتباط و مشاوره
              </p>
              <h2
                id="consultation-heading"
                className="mt-4 text-balance text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#0B0E17] dark:text-white"
              >
                آماده شروع یک گفت‌وگوی شفاف هستید؟
              </h2>
              <p className="mt-5 max-w-[44ch] text-sm leading-[1.95] text-[#556075] dark:text-[#98A2B6] sm:text-base">
                برای بررسی شرایط کسب‌وکار می‌توانید فرم کوتاه درخواست مشاوره را
                ثبت کنید یا از طریق یکی از راه‌های ارتباطی مستقیم پیام دهید.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="btn-white-primary inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  ثبت درخواست مشاوره
                </button>
                <a
                  href="#faq"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3E485C] underline-offset-4 transition-colors hover:text-[#0B0E17] hover:underline dark:text-[#A8B2C6] dark:hover:text-white"
                >
                  <span>پرسش‌های متداول</span>
                </a>
              </div>

              <p className="mt-7 max-w-[40ch] border-r border-[#0B0E17]/20 pr-4 text-xs leading-[1.85] text-[#647086] dark:border-white/20 dark:text-[#7E89A0]">
                اگر هنوز مطمئن نیستید کدام خدمت مناسب‌تر است، کافی‌ست در فرم
                مشاوره یا پیام مستقیم دغدغه اصلی خود را بنویسید.
              </p>
            </ScrollReveal>
          </div>

          {/* Open Hairline-Divided Direct Contact Channels (Left in RTL) */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.12}>
              <div className="flex items-baseline justify-between border-b border-[#0B0E17]/[0.12] pb-4 dark:border-white/[0.12]">
                <h3 className="text-xs font-semibold text-[#0B0E17] dark:text-white">
                  راه‌های ارتباطی مستقیم
                </h3>
                <span className="text-xs text-[#647086] dark:text-[#6F798F]">
                  پاسخ‌گویی در کوتاه‌ترین زمان
                </span>
              </div>

              <ul className="divide-y divide-[#0B0E17]/[0.09] border-b border-[#0B0E17]/[0.09] dark:divide-white/[0.09] dark:border-white/[0.09]">
                {CONTACT_CHANNELS.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      target={channel.isExternal ? '_blank' : undefined}
                      rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-[#0B0E17]/[0.02] dark:hover:bg-white/[0.02] sm:py-6 sm:px-2 -mx-2 px-2 rounded-lg"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0B0E17]/[0.11] text-[#1C2434] transition-colors duration-200 group-hover:border-[#0B0E17]/35 group-hover:text-[#0B0E17] dark:border-white/[0.12] dark:text-[#C7D0E2] dark:group-hover:border-white/40 dark:group-hover:text-white">
                          <ContactChannelIcon id={channel.id} />
                        </span>

                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-[#0B0E17] dark:text-white sm:text-[15px]">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-[#647086] dark:text-[#7E89A0]">
                            {channel.hint}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          dir={channel.isLtr ? 'ltr' : 'rtl'}
                          className="text-xs font-medium text-[#3E485C] transition-colors group-hover:text-[#0B0E17] dark:text-[#B5BFD3] dark:group-hover:text-white sm:text-sm"
                        >
                          {channel.value}
                        </span>
                        <ArrowUpLeft
                          aria-hidden="true"
                          className="h-4 w-4 text-[#647086] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0E17] dark:text-[#6F798F] dark:group-hover:text-white"
                        />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[11px] leading-[1.8] text-[#6B768B] dark:text-[#6F798F]">
                توجه: لینک تلگرام و اینستاگرام واقعی است؛ شماره تماس، ایمیل،
                واتساپ و لینکدین فعلی نمایشی هستند و پس از دریافت اطلاعات واقعی
                جایگزین می‌شوند.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
