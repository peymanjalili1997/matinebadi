import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import {
  SERVICES,
  type ConsultationServiceOption,
} from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

interface ServicesSectionProps {
  onSelectServiceForConsultation: (service: ConsultationServiceOption) => void;
}

const CARD_TITLES: Record<string, { display: string; sub: string }> = {
  'digital-strategy': { display: 'استراتژی', sub: 'بازاریابی و تحلیل' },
  'webinar-marketing': { display: 'وبینار', sub: 'جذب و تبدیل مخاطب' },
  'social-media-marketing': { display: 'سوشال مدیا', sub: 'هویت و محتوای برند' },
};

const CTA_LABELS: Partial<Record<string, string>> = {
  'digital-strategy': 'مشاوره استراتژی دیجیتال مارکتینگ',
  'webinar-marketing': 'مشاوره وبینار مارکتینگ',
  'social-media-marketing': 'مشاوره سوشال مدیا',
};

export function ServicesSection({
  onSelectServiceForConsultation,
}: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<ConsultationServiceOption>(SERVICES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<ConsultationServiceOption | null>(
    SERVICES[0].id
  );
  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  const handleMobileToggle = (id: ConsultationServiceOption) => {
    setMobileOpenId((prev) => (prev === id ? null : id));
    setActiveId(id);
  };

  return (
    <section
      id="services"
      className="relative border-t border-[#0B0E17]/[0.08] bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07090F] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        {/* Centered Header */}
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">خدمات</p>
          <h2 className="text-balance mt-3 text-[clamp(1.65rem,3.3vw,2.75rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
            سه مسیر برای رشد کسب‌وکار شما
          </h2>
          <p className="mt-4 text-sm leading-[1.85] text-[#556075] dark:text-[#98A2B6] sm:text-base">
            از تدوین استراتژی جامع تا طراحی مسیر وبینار و توسعه حضور در شبکه‌های
            اجتماعی.
          </p>
        </ScrollReveal>

        {/* Mobile Expandable Accordion Cards (< md) */}
        <div className="mt-10 flex flex-col gap-4 md:hidden">
          {SERVICES.map((service, idx) => {
            const isExpanded = mobileOpenId === service.id;
            const meta = CARD_TITLES[service.id] ?? {
              display: service.shortTitle,
              sub: service.title,
            };
            const panelId = `service-mobile-panel-${service.id}`;

            return (
              <ScrollReveal key={service.id} delay={idx * 0.1}>
                <div
                  data-mobile-service-card={service.id}
                  className={`overflow-hidden rounded-[1.5rem] border transition-colors duration-500 ${
                    isExpanded
                      ? 'border-[#0B0E17]/24 bg-white shadow-[0_14px_38px_rgba(11,14,23,0.07)] dark:border-white/25 dark:bg-[#0D111D] dark:shadow-none'
                      : 'border-[#0B0E17]/[0.09] bg-white/80 dark:border-white/[0.08] dark:bg-[#090C14]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => handleMobileToggle(service.id)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-right cursor-pointer"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#0B0E17]/10 bg-[#0B0E17] shadow-[0_6px_18px_rgba(11,14,23,0.14)] dark:border-transparent dark:shadow-none">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full"
                        imgClassName={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? 'scale-105 grayscale-[0.45] contrast-[1.08]'
                            : 'grayscale-[0.75] brightness-[0.86]'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="service-orb-vignette pointer-events-none absolute inset-0"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#556075] dark:text-[#98A2B6]">
                        {service.index} · {meta.sub}
                      </p>
                      <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0B0E17] dark:text-white">
                        {meta.display}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                        isExpanded
                          ? 'border-[#0B0E17] bg-[#0B0E17] text-white dark:border-white dark:bg-white dark:text-[#07090F]'
                          : 'border-[#0B0E17]/15 text-[#0B0E17] dark:border-white/15 dark:text-white'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-400 ${
                          isExpanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-label={service.title}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#0B0E17]/[0.08] px-5 pb-6 pt-5 dark:border-white/[0.08]">
                          <p className="text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8]">
                            خدمت {service.index} از ۰۳
                          </p>
                          <h4 className="mt-1.5 text-lg font-bold text-[#0B0E17] dark:text-white">
                            {service.title}
                          </h4>
                          <p className="mt-3 text-sm leading-[1.85] text-[#4E5A70] dark:text-[#98A2B6]">
                            {service.summary}
                          </p>
                          <p className="mt-4 border-t border-[#0B0E17]/[0.07] pt-3.5 text-xs leading-[1.85] text-[#2A3347] dark:border-white/[0.07] dark:text-[#EEF2FB]/80">
                            {service.outcome}
                          </p>

                          <ul className="mt-5 grid grid-cols-1 gap-2.5">
                            {service.capabilities.map((capability) => (
                              <li
                                key={capability}
                                className="flex items-center gap-2.5 text-sm text-[#1C2434] dark:text-[#EEF2FB]/90"
                              >
                                <Check className="h-4 w-4 shrink-0 text-[#2B4CB3] dark:text-[#8CA4E8]" />
                                <span>{capability}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6">
                            <button
                              type="button"
                              onClick={() => onSelectServiceForConsultation(service.id)}
                              className="btn-white-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold cursor-pointer"
                            >
                              <span>
                                {CTA_LABELS[service.id] ??
                                  `درخواست مشاوره ${service.shortTitle}`}
                              </span>
                              <ArrowLeft className="h-4 w-4 shrink-0" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Three Minimal Gallery Cards (Desktop md+) */}
        <div
          role="tablist"
          aria-label="سه خدمت اصلی"
          className="mt-14 hidden gap-5 md:grid md:grid-cols-3"
        >
          {SERVICES.map((service, idx) => {
            const isSelected = service.id === activeId;
            const meta = CARD_TITLES[service.id] ?? {
              display: service.shortTitle,
              sub: service.title,
            };
            return (
              <ScrollReveal
                key={service.id}
                delay={idx * 0.16}
                className="h-full"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="active-service-detail"
                  onClick={() => {
                    setActiveId(service.id);
                    setMobileOpenId(service.id);
                  }}
                  className={`group relative flex h-full w-full flex-col items-center overflow-hidden rounded-[1.75rem] border px-6 pb-10 pt-10 text-center transition-all duration-500 cursor-pointer ${
                    isSelected
                      ? 'border-[#0B0E17]/28 bg-white shadow-[0_14px_40px_rgba(11,14,23,0.07)] dark:border-white/30 dark:bg-[#0D111D] dark:shadow-none'
                      : 'border-[#0B0E17]/[0.09] bg-white/75 hover:border-[#0B0E17]/22 hover:bg-white dark:border-white/[0.08] dark:bg-[#090C14] dark:hover:border-white/20 dark:hover:bg-[#0B0F1A]'
                  }`}
                >
                  {/* Centered circular-framed glass sculpture plate */}
                  <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-full blur-2xl transition-opacity duration-500 ${
                        isSelected
                          ? 'bg-[#2B4CB3]/14 opacity-100 dark:bg-[#8CA4E8]/22'
                          : 'bg-[#0B0E17]/[0.06] opacity-40 group-hover:opacity-70 dark:bg-white/10 dark:opacity-45 dark:group-hover:opacity-75'
                      }`}
                    />
                    <div className="relative h-36 w-36 overflow-hidden rounded-full border border-[#0B0E17]/10 bg-[#0B0E17] shadow-[0_10px_28px_rgba(11,14,23,0.16)] sm:h-40 sm:w-40 dark:border-transparent dark:shadow-none">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full"
                        imgClassName={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSelected
                            ? 'scale-105 grayscale-[0.45] contrast-[1.08]'
                            : 'grayscale-[0.75] brightness-[0.86] group-hover:scale-105 group-hover:grayscale-[0.5]'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="service-orb-vignette pointer-events-none absolute inset-0"
                      />
                    </div>
                  </div>

                  {/* Wide minimal card title */}
                  <h3 className="mt-5 text-[1.75rem] font-semibold tracking-tight text-[#0B0E17] dark:text-white">
                    {meta.display}
                  </h3>

                  <div className="mt-3 flex items-center gap-3 text-xs text-[#556075] dark:text-[#98A2B6]">
                    <span aria-hidden="true" className="h-px w-6 bg-[#0B0E17]/15 dark:bg-white/15" />
                    <span>{service.index} · {meta.sub}</span>
                    <span aria-hidden="true" className="h-px w-6 bg-[#0B0E17]/15 dark:bg-white/15" />
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Interactive Detail Band Below the 3 Cards (Desktop md+) */}
        <ScrollReveal delay={0.12} className="hidden md:block">
          <div
            id="active-service-detail"
            role="tabpanel"
            className="obsidian-card mt-6 rounded-[1.75rem] p-7 sm:p-10 lg:p-12"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-[#2B4CB3] dark:text-[#8CA4E8]">
                    خدمت {activeService.index} از ۰۳
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#0B0E17] dark:text-white sm:text-[1.85rem]">
                    {activeService.title}
                  </h3>
                  <p className="mt-4 max-w-[54ch] text-sm leading-[1.9] text-[#4E5A70] dark:text-[#98A2B6] sm:text-base">
                    {activeService.summary}
                  </p>
                  <p className="mt-5 border-t border-[#0B0E17]/[0.08] pt-4 text-sm leading-relaxed text-[#2A3347] dark:border-white/[0.08] dark:text-[#EEF2FB]/80">
                    {activeService.outcome}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-7 lg:col-span-6">
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeService.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center gap-2.5 text-sm text-[#1C2434] dark:text-[#EEF2FB]/90"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#2B4CB3] dark:text-[#8CA4E8]" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForConsultation(activeService.id)}
                      className="btn-white-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <span>{CTA_LABELS[activeService.id] ?? `درخواست مشاوره ${activeService.shortTitle}`}</span>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
