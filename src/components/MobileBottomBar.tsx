import { ArrowUp } from 'lucide-react';

interface MobileBottomBarProps {
  visible: boolean;
  onRequestConsultation: () => void;
}

export function MobileBottomBar({
  visible,
  onRequestConsultation,
}: MobileBottomBarProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      role="region"
      aria-label="دسترسی سریع موبایل"
      aria-hidden={!visible}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-[calc(100%+16px)] opacity-0'
      }`}
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={onRequestConsultation}
          className={`btn-white-primary flex h-12 flex-1 items-center justify-center rounded-full text-sm font-semibold whitespace-nowrap shadow-[0_10px_28px_-8px_rgba(7,9,15,0.45)] cursor-pointer dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.7)] ${
            visible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          درخواست مشاوره
        </button>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={scrollToTop}
          aria-label="بازگشت به بالای صفحه"
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0B0E17]/15 bg-white text-[#0B0E17] shadow-[0_10px_28px_-8px_rgba(7,9,15,0.32)] transition-colors duration-150 hover:border-[#0B0E17]/35 active:scale-95 cursor-pointer dark:border-white/20 dark:bg-[#0D111D] dark:text-white dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.7)] dark:hover:border-white/40 ${
            visible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <ArrowUp className="h-[18px] w-[18px]" strokeWidth={1.9} />
        </button>
      </div>
    </div>
  );
}
