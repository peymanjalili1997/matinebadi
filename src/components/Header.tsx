import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '../data/siteContent';
import type { ThemeMode } from '../App';

interface HeaderProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onRequestConsultation: () => void;
  hideOnMobile?: boolean;
}

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  onRequestConsultation,
  hideOnMobile = false,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleCtaClick = () => {
    setMenuOpen(false);
    onRequestConsultation();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hideOnMobile && !menuOpen
            ? '-translate-y-full md:translate-y-0'
            : 'translate-y-0'
        } ${
          scrolled
            ? 'obsidian-nav py-3.5'
            : 'border-b border-[#0B0E17]/[0.06] bg-[#F7F8FA]/82 py-5 backdrop-blur-md dark:border-transparent dark:bg-transparent dark:py-6 dark:backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-12">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#home"
            className="text-[1.0625rem] font-bold tracking-tight text-[#0B0E17] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 dark:text-white"
            aria-label={`${BRAND_INFO.fullName} — بازگشت به ابتدای صفحه`}
          >
            {BRAND_INFO.fullName}
          </a>

          {/* Zone 2: Minimal navigation links */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-8 text-[0.875rem] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0B0E17] dark:text-white'
                      : 'text-[#556075] hover:text-[#0B0E17] dark:text-[#98A2B6] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-px bg-[#0B0E17]/80 dark:bg-white/85"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + primary action + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'فعال‌سازی حالت روشن' : 'فعال‌سازی حالت تیره'}
              title={theme === 'dark' ? 'حالت روشن' : 'حالت تیره'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B0E17]/12 bg-white/80 text-[#0B0E17] backdrop-blur-md transition-colors hover:border-[#0B0E17]/30 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/35 dark:hover:bg-white/[0.08] shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={handleCtaClick}
              className="btn-white-primary hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[0.8125rem] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              درخواست مشاوره
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B0E17]/12 bg-white/80 text-[#0B0E17] backdrop-blur-md transition-colors hover:border-[#0B0E17]/30 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/35 lg:hidden shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="منوی ناوبری موبایل"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-md dark:bg-black/80 lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-full w-[min(80vw,312px)] flex-col justify-between border-l border-[#0B0E17]/10 bg-[#F7F8FA] px-6 pb-8 pt-24 shadow-2xl dark:border-white/10 dark:bg-[#07090F]"
            >
              <nav aria-label="لینک‌های موبایل" className="flex flex-col divide-y divide-[#0B0E17]/[0.08] dark:divide-white/[0.08]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.07, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-center justify-between py-4 text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-[#0B0E17] dark:text-white'
                        : 'text-[#556075] hover:text-[#0B0E17] dark:text-[#98A2B6] dark:hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowLeft className="h-4 w-4 opacity-50" />
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#697489] dark:text-[#6F798F]">
                  {BRAND_INFO.slogan}
                </p>
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="btn-white-primary flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold cursor-pointer"
                >
                  درخواست مشاوره
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
