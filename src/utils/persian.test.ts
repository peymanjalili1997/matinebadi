import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toEnglishDigits,
  toPersianDigits,
  normalizePhoneNumber,
  isValidIranianPhone,
  validateConsultationForm,
  computeProcessStageIndex,
} from './persian';

test('converts Persian and Arabic digits to English digits', () => {
  assert.equal(toEnglishDigits('۰۹۱۲۳۴۵۶۷۸۹'), '09123456789');
  assert.equal(toEnglishDigits('٠٩١٢٣٤٥٦٧٨٩'), '09123456789');
  assert.equal(toEnglishDigits('کد ۱۲۳ - 456'), 'کد 123 - 456');
});

test('converts English digits to Persian digits', () => {
  assert.equal(toPersianDigits('0123456789'), '۰۱۲۳۴۵۶۷۸۹');
  assert.equal(toPersianDigits(2026), '۲۰۲۶');
});

test('normalizes and validates Iranian phone numbers in Persian and English formats', () => {
  assert.equal(normalizePhoneNumber('۰۹۱۲-۳۴۵-۶۷۸۹'), '09123456789');
  assert.equal(normalizePhoneNumber('+98 912 345 6789'), '09123456789');
  assert.equal(normalizePhoneNumber('00989123456789'), '09123456789');
  assert.equal(normalizePhoneNumber('۹۱۲۳۴۵۶۷۸۹'), '09123456789');

  assert.equal(isValidIranianPhone('۰۹۱۲۳۴۵۶۷۸۹'), true);
  assert.equal(isValidIranianPhone('09123456789'), true);
  assert.equal(isValidIranianPhone('09123456'), false);
  assert.equal(isValidIranianPhone('08123456789'), false);
  assert.equal(isValidIranianPhone(''), false);
});

test('validates consultation form and returns structured errors', () => {
  const invalid = validateConsultationForm({
    fullName: '',
    phone: '۱۲۳۴۵',
    businessName: '',
    service: 'digital-strategy',
    projectDetails: 'کوتاه',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.businessName);
  assert.ok(invalid.errors.projectDetails);

  const valid = validateConsultationForm({
    fullName: 'سارا محمدی',
    phone: '۰۹۱۲ ۳۴۵ ۶۷۸۹',
    businessName: 'آکادمی نوین',
    service: 'webinar-marketing',
    projectDetails: 'قصد داریم برای معرفی دوره جدید یک وبینار هدفمند طراحی کنیم.',
  });

  assert.equal(valid.valid, true);
  assert.equal(valid.normalizedPhone, '09123456789');
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('maps scroll progress cleanly to the three signature process stages', () => {
  assert.equal(computeProcessStageIndex(0), 0);
  assert.equal(computeProcessStageIndex(0.25), 0);
  assert.equal(computeProcessStageIndex(0.45), 1);
  assert.equal(computeProcessStageIndex(0.71), 1);
  assert.equal(computeProcessStageIndex(0.72), 2);
  assert.equal(computeProcessStageIndex(1), 2);
  assert.equal(computeProcessStageIndex(1.5), 2);
});
