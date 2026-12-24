import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SignatureProcessSection } from './components/SignatureProcessSection';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { FaqSection } from './components/FaqSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import type { ConsultationServiceOption } from './data/siteContent';

const OBSERVED_SECTION_IDS = [
  'home',
  'stats',
  'services',
  'portfolio',
  'testimonials',
  'about',
  'process',
  'audience',
  'faq',
  'consultation',
];

export type ThemeMode = 'dark' | 'light';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [selectedService, setSelectedService] =
    useState<ConsultationServiceOption>('digital-strategy');
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<'top' | 'down' | 'up'>('top');
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 40) {
        setScrollDirection('top');
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta >= 6) {
        setScrollDirection('down');
        lastScrollYRef.current = currentY;
      } else if (delta <= -6) {
        setScrollDirection('up');
        lastScrollYRef.current = currentY;
      }
    };

    lastScrollYRef.current = Math.max(0, window.scrollY);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('matin-theme', theme);
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openConsultationModal = useCallback(() => {
    setIsConsultationOpen(true);
  }, []);

  const closeConsultationModal = useCallback(() => {
    setIsConsultationOpen(false);
  }, []);

  const handleSelectServiceForConsultation = useCallback(
    (service: ConsultationServiceOption) => {
      setSelectedService(service);
      setSelectionTimestamp(Date.now());
      setIsConsultationOpen(true);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F8FA] text-[#0B0E17] transition-colors duration-200 dark:bg-[#07090F] dark:text-[#EEF2FB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0B0E17] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-white dark:focus:text-[#07090F]"
        >
          رفتن به محتوای اصلی
        </a>

        <Header
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onRequestConsultation={openConsultationModal}
          hideOnMobile={scrollDirection === 'down'}
        />

        <main id="main-content">
          <HeroSection onRequestConsultation={openConsultationModal} />
          <StatsSection />
          <ServicesSection
            onSelectServiceForConsultation={handleSelectServiceForConsultation}
          />
          <PortfolioSection
            onSelectServiceForConsultation={handleSelectServiceForConsultation}
          />
          <TestimonialsSection />
          <AboutSection onRequestConsultation={openConsultationModal} />
          <SignatureProcessSection
            onRequestConsultation={openConsultationModal}
          />
          <TargetAudienceSection
            onSelectServiceForConsultation={handleSelectServiceForConsultation}
          />
          <FaqSection onRequestConsultation={openConsultationModal} />
          <ConsultationSection onOpenConsultation={openConsultationModal} />
        </main>

        <Footer onRequestConsultation={openConsultationModal} />

        <MobileBottomBar
          visible={scrollDirection === 'up'}
          onRequestConsultation={openConsultationModal}
        />

        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={closeConsultationModal}
          selectedService={selectedService}
          selectionTimestamp={selectionTimestamp}
          onServiceChange={setSelectedService}
        />
      </div>
    </MotionConfig>
  );
}
