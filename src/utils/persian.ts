import type { ConsultationServiceOption } from '../data/siteContent';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toEnglishDigits(input: string): string {
  let result = input;
  for (let i = 0; i < 10; i += 1) {
    result = result.replaceAll(PERSIAN_DIGITS[i], String(i));
    result = result.replaceAll(ARABIC_DIGITS[i], String(i));
  }
  return result;
}

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function normalizePhoneNumber(input: string): string {
  const english = toEnglishDigits(input);
  const cleaned = english.replace(/[\s\-().]/g, '');
  if (cleaned.startsWith('+98')) {
    return `0${cleaned.slice(3)}`;
  }
  if (cleaned.startsWith('0098')) {
    return `0${cleaned.slice(4)}`;
  }
  if (cleaned.startsWith('98') && cleaned.length === 12) {
    return `0${cleaned.slice(2)}`;
  }
  if (/^9\d{9}$/.test(cleaned)) {
    return `0${cleaned}`;
  }
  return cleaned;
}

export function isValidIranianPhone(input: string): boolean {
  const normalized = normalizePhoneNumber(input);
  return /^09\d{9}$/.test(normalized);
}

export interface ConsultationFormValues {
  fullName: string;
  phone: string;
  businessName: string;
  service: ConsultationServiceOption;
  projectDetails: string;
}

export type ConsultationFormErrors = Partial<
  Record<keyof ConsultationFormValues, string>
>;

export interface ValidationResult {
  valid: boolean;
  errors: ConsultationFormErrors;
  normalizedPhone: string;
}

export function validateConsultationForm(
  values: ConsultationFormValues
): ValidationResult {
  const errors: ConsultationFormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedBusiness = values.businessName.trim();
  const trimmedDetails = values.projectDetails.trim();
  const normalizedPhone = normalizePhoneNumber(values.phone);

  if (!trimmedName) {
    errors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  } else if (trimmedName.length < 3) {
    errors.fullName = 'نام و نام خانوادگی باید حداقل ۳ حرف باشد.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'لطفاً شماره تماس خود را وارد کنید.';
  } else if (!/^09\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).';
  }

  if (!trimmedBusiness) {
    errors.businessName = 'لطفاً نام کسب‌وکار یا برند خود را بنویسید.';
  }

  if (!values.service) {
    errors.service = 'لطفاً یکی از گزینه‌های خدمت را انتخاب کنید.';
  }

  if (!trimmedDetails) {
    errors.projectDetails = 'لطفاً توضیح کوتاهی درباره چالش یا هدف خود بنویسید.';
  } else if (trimmedDetails.length < 15) {
    errors.projectDetails = 'توضیحات پروژه باید حداقل ۱۵ کاراکتر باشد.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function computeProcessStageIndex(progress: number): 0 | 1 | 2 {
  const p = clamp(progress, 0, 1);
  if (p < 0.36) return 0;
  if (p < 0.72) return 1;
  return 2;
}
