import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, X } from 'lucide-react';
import {
  CONSULTATION_SERVICE_OPTIONS,
  CONTACT_CHANNELS,
  type ConsultationServiceOption,
} from '../data/siteContent';
import {
  toPersianDigits,
  validateConsultationForm,
  type ConsultationFormErrors,
  type ConsultationFormValues,
} from '../utils/persian';
import { ContactChannelIcon } from './ContactChannelIcon';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService: ConsultationServiceOption;
  selectionTimestamp: number;
  onServiceChange: (service: ConsultationServiceOption) => void;
}

const QUICK_CHANNELS = CONTACT_CHANNELS.filter((channel) =>
  ['phone', 'telegram', 'whatsapp'].includes(channel.id)
);

export function ConsultationModal({
  isOpen,
  onClose,
  selectedService,
  selectionTimestamp,
  onServiceChange,
}: ConsultationModalProps) {
  const [values, setValues] = useState<ConsultationFormValues>({
    fullName: '',
    phone: '',
    businessName: '',
    service: selectedService,
    projectDetails: '',
  });
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serviceHighlighted, setServiceHighlighted] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState<{
    fullName: string;
    serviceLabel: string;
    phonePersian: string;
  } | null>(null);

  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Sync pre-selected service when a user clicks a service or portfolio consultation CTA
  useEffect(() => {
    setValues((prev) => ({ ...prev, service: selectedService }));
    if (selectionTimestamp > 0) {
      setSubmittedPreview(null);
      setServiceHighlighted(true);
      const timer = window.setTimeout(() => setServiceHighlighted(false), 1600);
      return () => window.clearTimeout(timer);
    }
  }, [selectedService, selectionTimestamp]);

  // Body scroll lock, Escape close, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const updateField = <K extends keyof ConsultationFormValues>(
    field: K,
    value: ConsultationFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'service') {
      onServiceChange(value as ConsultationServiceOption);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateConsultationForm(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const matchedOption =
      CONSULTATION_SERVICE_OPTIONS.find((item) => item.value === values.service)
        ?.label ?? '';

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedPreview({
        fullName: values.fullName.trim(),
        serviceLabel: matchedOption,
        phonePersian: toPersianDigits(validation.normalizedPhone),
      });
    }, 650);
  };

  const handleReset = () => {
    setSubmittedPreview(null);
    setValues({
      fullName: '',
      phone: '',
      businessName: '',
      service: 'digital-strategy',
      projectDetails: '',
    });
    setErrors({});
  };

  const inputClass =
    'w-full rounded-xl border bg-[#F4F6FA] px-4 py-3 text-sm text-[#0B0E17] placeholder:text-[#6B768B] transition-colors focus:outline-none focus:ring-2 dark:bg-[#07090F]/85 dark:text-white dark:placeholder:text-[#6F798F]';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="consultation-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#07090F]/65 p-4 backdrop-blur-md dark:bg-[#05070C]/80 sm:p-6"
        >
          <motion.div
            key="consultation-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-[1.5rem] border border-[#0B0E17]/[0.1] bg-white p-6 shadow-[0_30px_90px_-25px_rgba(7,9,15,0.45)] dark:border-white/[0.1] dark:bg-[#0B0E17] dark:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] sm:p-9"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#0B0E17]/[0.08] pb-5 dark:border-white/[0.08]">
              <div>
                <p className="text-[11px] font-medium text-[#647086] dark:text-[#8CA4E8]">
                  جلسه مشاوره اولیه
                </p>
                <h2
                  id="consultation-modal-title"
                  className="mt-1.5 text-xl font-bold tracking-[-0.015em] text-[#0B0E17] dark:text-white sm:text-2xl"
                >
                  ثبت درخواست مشاوره
                </h2>
                <p className="mt-2 text-xs leading-[1.8] text-[#556075] dark:text-[#98A2B6] sm:text-sm">
                  کمی از کسب‌وکار و دغدغه فعلی‌تان بگویید تا مناسب‌ترین مسیر را بررسی کنیم.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن پنجره درخواست مشاوره"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0B0E17]/[0.12] text-[#3E485C] transition-colors hover:border-[#0B0E17]/35 hover:text-[#0B0E17] cursor-pointer dark:border-white/[0.12] dark:text-[#98A2B6] dark:hover:border-white/35 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form or Success Preview */}
            <div className="mt-6">
              {submittedPreview ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#0B0E17]/15 bg-[#0B0E17]/[0.04] text-[#0B0E17] dark:border-white/20 dark:bg-white/[0.06] dark:text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B0E17] dark:text-white sm:text-xl">
                    درخواست شما با موفقیت شبیه‌سازی شد
                  </h3>
                  <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-[1.9] text-[#556075] dark:text-[#98A2B6]">
                    سپاس از شما، {submittedPreview.fullName}. موضوع انتخاب‌شده «
                    {submittedPreview.serviceLabel}» با شماره{' '}
                    <span
                      dir="ltr"
                      className="inline-block font-semibold text-[#0B0E17] dark:text-white"
                    >
                      {submittedPreview.phonePersian}
                    </span>{' '}
                    در حالت پیش‌نمایش ثبت شد.
                  </p>
                  <p className="mx-auto mt-4 max-w-[46ch] rounded-xl border border-[#0B0E17]/[0.08] bg-[#F4F6FA] px-4 py-3 text-xs leading-relaxed text-[#556075] dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#6F798F]">
                    توجه: این ارسال صرفاً برای نمایش تعامل فرم در پیش‌نمایش است و
                    هیچ داده‌ای منتقل یا ذخیره نشده است.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center rounded-full border border-[#0B0E17]/20 px-6 py-2.5 text-sm font-medium text-[#0B0E17] transition-colors hover:border-[#0B0E17]/45 cursor-pointer dark:border-white/20 dark:text-white dark:hover:border-white/45"
                    >
                      ثبت درخواست جدید
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-white-primary inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      بازگشت به سایت
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 sm:space-y-5"
                  aria-label="فرم درخواست مشاوره"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-consultation-fullname"
                        className="mb-1.5 block text-xs font-medium text-[#1C2434] dark:text-[#EEF2FB]"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        ref={firstInputRef}
                        id="modal-consultation-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="مثلاً: سارا محمدی"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'modal-error-fullname' : undefined}
                        className={`${inputClass} ${
                          errors.fullName
                            ? 'border-rose-500/70 focus:ring-rose-500/25 dark:border-rose-400/75 dark:focus:ring-rose-400/30'
                            : 'border-[#0B0E17]/[0.12] focus:border-[#0B0E17]/40 focus:ring-[#0B0E17]/10 dark:border-white/[0.12] dark:focus:border-white/45 dark:focus:ring-white/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="modal-error-fullname"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-consultation-phone"
                        className="mb-1.5 block text-xs font-medium text-[#1C2434] dark:text-[#EEF2FB]"
                      >
                        شماره تماس
                      </label>
                      <input
                        id="modal-consultation-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        dir="ltr"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'modal-error-phone' : undefined}
                        className={`${inputClass} text-right ${
                          errors.phone
                            ? 'border-rose-500/70 focus:ring-rose-500/25 dark:border-rose-400/75 dark:focus:ring-rose-400/30'
                            : 'border-[#0B0E17]/[0.12] focus:border-[#0B0E17]/40 focus:ring-[#0B0E17]/10 dark:border-white/[0.12] dark:focus:border-white/45 dark:focus:ring-white/15'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="modal-error-phone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-consultation-business"
                        className="mb-1.5 block text-xs font-medium text-[#1C2434] dark:text-[#EEF2FB]"
                      >
                        نام کسب‌وکار
                      </label>
                      <input
                        id="modal-consultation-business"
                        name="businessName"
                        type="text"
                        value={values.businessName}
                        onChange={(e) => updateField('businessName', e.target.value)}
                        placeholder="مثلاً: آموزشگاه یا فروشگاه شما"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'modal-error-business' : undefined}
                        className={`${inputClass} ${
                          errors.businessName
                            ? 'border-rose-500/70 focus:ring-rose-500/25 dark:border-rose-400/75 dark:focus:ring-rose-400/30'
                            : 'border-[#0B0E17]/[0.12] focus:border-[#0B0E17]/40 focus:ring-[#0B0E17]/10 dark:border-white/[0.12] dark:focus:border-white/45 dark:focus:ring-white/15'
                        }`}
                      />
                      {errors.businessName && (
                        <p
                          id="modal-error-business"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-consultation-service"
                        className="mb-1.5 block text-xs font-medium text-[#1C2434] dark:text-[#EEF2FB]"
                      >
                        نوع خدمت موردنظر
                      </label>
                      <div className="relative">
                        <select
                          id="modal-consultation-service"
                          name="service"
                          value={values.service}
                          onChange={(e) =>
                            updateField(
                              'service',
                              e.target.value as ConsultationServiceOption
                            )
                          }
                          aria-invalid={Boolean(errors.service)}
                          className={`${inputClass} appearance-none pl-10 pr-4 cursor-pointer ${
                            serviceHighlighted
                              ? 'border-[#2B4CB3] ring-2 ring-[#2B4CB3]/25 dark:border-[#8CA4E8] dark:ring-[#8CA4E8]/35'
                              : errors.service
                                ? 'border-rose-500/70 focus:ring-rose-500/25 dark:border-rose-400/75 dark:focus:ring-rose-400/30'
                                : 'border-[#0B0E17]/[0.12] focus:border-[#0B0E17]/40 focus:ring-[#0B0E17]/10 dark:border-white/[0.12] dark:focus:border-white/45 dark:focus:ring-white/15'
                          }`}
                        >
                          {CONSULTATION_SERVICE_OPTIONS.map((option) => (
                            <option
                              key={option.value}
                              value={option.value}
                              className="bg-white text-[#0B0E17] dark:bg-[#0B0E17] dark:text-white"
                            >
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#556075] dark:text-[#98A2B6]"
                        />
                      </div>
                      {errors.service && (
                        <p
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-consultation-details"
                      className="mb-1.5 block text-xs font-medium text-[#1C2434] dark:text-[#EEF2FB]"
                    >
                      توضیحات پروژه
                    </label>
                    <textarea
                      id="modal-consultation-details"
                      name="projectDetails"
                      rows={3}
                      value={values.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      placeholder="به‌اختصار بنویسید در چه حوزه‌ای فعالیت می‌کنید و مهم‌ترین چالش یا هدف شما چیست..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      aria-describedby={
                        errors.projectDetails ? 'modal-error-details' : undefined
                      }
                      className={`${inputClass} resize-y leading-[1.8] ${
                        errors.projectDetails
                          ? 'border-rose-500/70 focus:ring-rose-500/25 dark:border-rose-400/75 dark:focus:ring-rose-400/30'
                          : 'border-[#0B0E17]/[0.12] focus:border-[#0B0E17]/40 focus:ring-[#0B0E17]/10 dark:border-white/[0.12] dark:focus:border-white/45 dark:focus:ring-white/15'
                      }`}
                    />
                    {errors.projectDetails && (
                      <p
                        id="modal-error-details"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.projectDetails}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-white-primary inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-semibold disabled:opacity-70 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>در حال ثبت آزمایشی...</span>
                        </>
                      ) : (
                        <span>ثبت درخواست مشاوره</span>
                      )}
                    </button>

                    <span className="text-xs text-[#647086] dark:text-[#6F798F]">
                      حالت نمایشی — بدون ارسال اطلاعات
                    </span>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Quick Contact Footer */}
            <div className="mt-7 flex flex-col gap-3 border-t border-[#0B0E17]/[0.08] pt-5 dark:border-white/[0.08] sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#647086] dark:text-[#7E89A0]">
                ترجیح می‌دهید مستقیم ارتباط بگیرید؟
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {QUICK_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.isExternal ? '_blank' : undefined}
                    rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C2434] transition-colors hover:text-[#2B4CB3] dark:text-[#C7D0E2] dark:hover:text-white"
                  >
                    <ContactChannelIcon id={channel.id} className="h-3.5 w-3.5" />
                    <span>{channel.id === 'phone' ? 'تماس' : channel.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
