import { ArrowUp } from 'lucide-react';
import {
  BRAND_INFO,
  CONTACT_CHANNELS,
  NAV_ITEMS,
  SERVICES,
  TARGET_AUDIENCES,
} from '../data/siteContent';
import { ContactChannelIcon } from './ContactChannelIcon';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onRequestConsultation: () => void;
}

export function Footer({ onRequestConsultation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#07090F] pt-16 pb-8 text-[#EEF2FB] sm:pt-20 md:pb-10">
      {/* Subtle rising sapphire glow at bottom center */}
      <div
        aria-hidden="true"
        className="footer-sapphire-glow pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        {/* Top Row: Brand Wordmark & Summary (Right) + Primary Action (Left) */}
        <ScrollReveal
          y={22}
          margin="0px"
          className="flex flex-col items-start justify-between gap-8 pb-12 sm:flex-row sm:items-center"
        >
          <div className="max-w-md">
            <p className="text-2xl font-bold tracking-tight text-white">
              {BRAND_INFO.fullName}
            </p>
            <p className="mt-2.5 text-sm leading-[1.85] text-[#98A2B6]">
              {BRAND_INFO.title} — {BRAND_INFO.slogan}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="text-xs text-[#98A2B6]">
              آماده گفت‌وگو درباره مسیر رشد کسب‌وکار شما
            </p>
            <button
              type="button"
              onClick={onRequestConsultation}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-[#07090F] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E6EBF7] active:translate-y-0 cursor-pointer"
            >
              درخواست مشاوره
            </button>
          </div>
        </ScrollReveal>

        {/* Multi-column editorial links */}
        <ScrollReveal
          delay={0.08}
          y={22}
          margin="0px"
          className="grid grid-cols-2 gap-10 border-t border-white/[0.08] py-12 lg:grid-cols-4"
        >
          <div>
            <h3 className="text-xs font-semibold text-white">بخش‌ها</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#98A2B6]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">خدمات</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#98A2B6]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-white">
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">مخاطبان</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#98A2B6]">
              {TARGET_AUDIENCES.map((aud) => (
                <li key={aud.id}>
                  <a href="#audience" className="transition-colors hover:text-white">
                    {aud.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">راه‌های ارتباطی</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#98A2B6]">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.isExternal ? '_blank' : undefined}
                    rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <ContactChannelIcon
                      id={channel.id}
                      className="h-3.5 w-3.5 shrink-0 text-[#7E89A0]"
                    />
                    <span dir={channel.isLtr ? 'ltr' : 'rtl'}>
                      {channel.id === 'whatsapp' ? channel.label : channel.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Bottom Copyright Row */}
        <ScrollReveal
          delay={0.14}
          y={14}
          margin="0px"
          className="flex flex-col items-center justify-between gap-2.5 border-t border-white/[0.08] pt-6 text-center text-xs text-[#6F798F] md:flex-row md:gap-4 md:text-right"
        >
          <p>© ۱۴۰۵ {BRAND_INFO.fullName}. تمامی حقوق محفوظ است.</p>

          <div className="flex items-center justify-center gap-6">
            <span className="font-latin tracking-wide">{BRAND_INFO.englishName}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="بازگشت به بالای صفحه"
              className="hidden items-center gap-1.5 text-[#98A2B6] transition-colors hover:text-white cursor-pointer md:inline-flex"
            >
              <span>بازگشت به بالا</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
