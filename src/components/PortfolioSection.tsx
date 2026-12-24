import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type ConsultationServiceOption,
  type PortfolioItem,
} from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

interface PortfolioSectionProps {
  onSelectServiceForConsultation: (service: ConsultationServiceOption) => void;
}

type PortfolioFilter = 'all' | Exclude<ConsultationServiceOption, 'unsure'>;

const FILTER_OPTIONS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'همه پروژه‌ها' },
  { id: 'digital-strategy', label: 'استراتژی دیجیتال' },
  { id: 'webinar-marketing', label: 'وبینار مارکتینگ' },
  { id: 'social-media-marketing', label: 'سوشال مدیا' },
];

export function PortfolioSection({
  onSelectServiceForConsultation,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const handleSelectFilter = (
    optionId: PortfolioFilter,
    buttonEl: HTMLButtonElement
  ) => {
    setActiveFilter(optionId);

    const bar = filterBarRef.current;
    if (!bar || bar.scrollWidth <= bar.clientWidth) return;

    const buttons = Array.from(
      bar.querySelectorAll<HTMLButtonElement>('button[role="tab"]')
    );
    const activeIdx = buttons.indexOf(buttonEl);
    if (activeIdx === -1) return;

    const barRect = bar.getBoundingClientRect();
    const btnRect = buttonEl.getBoundingClientRect();
    const pad = 6;

    // First tab returns cleanly to the start (right edge in RTL)
    if (activeIdx === 0) {
      const deltaToStart = btnRect.right - (barRect.right - pad);
      if (Math.abs(deltaToStart) > 1) {
        bar.scrollBy({ left: deltaToStart, behavior: 'smooth' });
      }
      return;
    }

    // In RTL, a negative scrollBy({ left }) shifts content rightward to reveal items on the left.
    const lastBtn = buttons[buttons.length - 1];
    const lastRect = lastBtn.getBoundingClientRect();
    const neededForLast = lastRect.left - (barRect.left + pad); // < 0 means last item is clipped on left
    const rightRoomForActive = barRect.right - pad - btnRect.right; // > 0 means active tab can move right

    let delta = 0;
    if (btnRect.left < barRect.left + pad) {
      delta = btnRect.left - (barRect.left + pad);
    } else if (neededForLast < 0 && rightRoomForActive > 0) {
      delta = -Math.min(-neededForLast, rightRoomForActive);
    } else if (btnRect.right > barRect.right - pad) {
      delta = btnRect.right - (barRect.right - pad);
    }

    if (Math.abs(delta) > 1) {
      bar.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  const visibleItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleRequestSimilar = (service: ConsultationServiceOption) => {
    setSelectedProject(null);
    onSelectServiceForConsultation(service);
  };

  return (
    <section
      id="portfolio"
      className="dark relative border-t border-white/[0.06] bg-[#07090F] py-24 text-[#EEF2FB] transition-colors duration-300 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
        {/* Header + clean segmented filter bar */}
        <ScrollReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#556075] dark:text-[#98A2B6]">نمونه‌کارها</p>
            <h2 className="text-balance mt-3 text-[clamp(1.65rem,3.1vw,2.65rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B0E17] dark:text-white">
              منتخب پروژه‌ها از تحلیل تا تأثیر
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-[1.9] text-[#556075] dark:text-[#98A2B6] sm:text-base">
              مروری بر ساختار فکر، طراحی مسیر و نحوه اجرای راهکارها در کسب‌وکارهای
              مختلف.
            </p>
          </div>

          <div
            ref={filterBarRef}
            role="tablist"
            aria-label="فیلتر دسته‌بندی نمونه‌کارها"
            className="flex w-full max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[#0B0E17]/[0.1] bg-[#EAEEF5] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/[0.1] dark:bg-[#0B0E17] lg:w-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={(event) => handleSelectFilter(option.id, event.currentTarget)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-[0.8125rem] ${
                    isActive
                      ? 'bg-[#0B0E17] text-white dark:bg-white dark:text-[#07090F]'
                      : 'text-[#4E5A70] hover:text-[#0B0E17] dark:text-[#98A2B6] dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Responsive editorial portfolio grid */}
        <ScrollReveal delay={0.1} y={24}>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="obsidian-card group flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] text-right cursor-pointer"
                >
                  {/* 4:3 visual thumbnail */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#0B0E17]/[0.06] bg-[#0B0E17] dark:border-white/[0.06]">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full"
                      imgClassName="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07090F]/55 to-transparent dark:from-[#07090F]/70"
                    />
                  </div>

                  {/* Clean zero-pill editorial card body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-2.5 text-xs text-[#556075] dark:text-[#98A2B6]">
                      <span className="font-semibold text-[#2B4CB3] tabular-nums dark:text-[#8CA4E8]">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="text-[#0B0E17]/25 dark:text-white/25">
                        ·
                      </span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold leading-[1.45] text-[#0B0E17] dark:text-white sm:text-[1.18rem]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-[1.85] text-[#4E5A70] dark:text-[#98A2B6]">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#0B0E17]/[0.07] pt-4 text-xs font-semibold text-[#1C2434] transition-colors group-hover:text-[#0B0E17] dark:border-white/[0.06] dark:text-[#EEF2FB] dark:group-hover:text-white sm:text-sm">
                      <span>بررسی جزئیات پروژه</span>
                      <ArrowLeft className="h-4 w-4 text-[#556075] transition-transform group-hover:-translate-x-1 group-hover:text-[#0B0E17] dark:text-[#98A2B6] dark:group-hover:text-white" />
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0E17]/55 p-4 backdrop-blur-md dark:bg-black/80 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] border border-[#0B0E17]/[0.1] bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0B0E17]"
            >
              {/* Close control */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="بستن جزئیات نمونه‌کار"
                className="absolute left-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#07090F]/70 text-white backdrop-blur-md transition-colors hover:border-white/55 hover:bg-[#07090F]/85 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Top image banner */}
              <div className="relative aspect-[16/8.2] w-full overflow-hidden border-b border-[#0B0E17]/[0.08] bg-[#07090F] dark:border-white/[0.08]">
                <SmartImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full"
                  imgClassName="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/95 via-white/30 to-transparent dark:from-[#0B0E17] dark:via-transparent"
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#556075] dark:text-[#98A2B6]">
                  <span className="font-semibold text-[#2B4CB3] tabular-nums dark:text-[#8CA4E8]">
                    {selectedProject.index}
                  </span>
                  <span aria-hidden="true" className="text-[#0B0E17]/25 dark:text-white/25">
                    ·
                  </span>
                  <span>{selectedProject.categoryLabel}</span>
                  <span aria-hidden="true" className="text-[#0B0E17]/25 dark:text-white/25">
                    ·
                  </span>
                  <span>{selectedProject.sector}</span>
                </div>

                <h3
                  id="portfolio-modal-title"
                  className="mt-3 text-[clamp(1.45rem,2.6vw,2rem)] font-bold leading-[1.35] text-[#0B0E17] dark:text-white"
                >
                  {selectedProject.title}
                </h3>

                {/* 3-stage breakdown matching site philosophy */}
                <div className="mt-8 grid grid-cols-1 gap-7 border-y border-[#0B0E17]/[0.09] py-7 dark:border-white/[0.08] sm:grid-cols-3 sm:gap-6">
                  <div>
                    <p className="text-xs font-semibold text-[#2B4CB3] dark:text-[#8CA4E8]">
                      ۰۱ · چالش و تحلیل
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#3E495E] dark:text-[#B8C2D6]">
                      {selectedProject.challenge}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#2B4CB3] dark:text-[#8CA4E8]">
                      ۰۲ · استراتژی و خلق
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#3E495E] dark:text-[#B8C2D6]">
                      {selectedProject.strategy}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#2B4CB3] dark:text-[#8CA4E8]">
                      ۰۳ · خروجی و تأثیر
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#3E495E] dark:text-[#B8C2D6]">
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-[#647086] dark:text-[#6F798F]">
                    این پروژه به‌عنوان نمونه نمایشی قرار گرفته و پس از دریافت
                    مستندات واقعی جایگزین می‌شود.
                  </p>

                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(selectedProject.category)}
                    className="btn-white-primary inline-flex shrink-0 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    درخواست مشاوره مشابه
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
