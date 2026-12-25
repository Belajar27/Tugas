const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s\-()]{7,24}$/;

export function sanitizeImageUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/\[.*?\]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || `item-${Date.now()}`;
}

export function formatIndonesianDate(isoDate: string | null | undefined): string {
  if (!isoDate) return 'Tanggal belum ditetapkan';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export interface ContactValidationInput {
  full_name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  full_name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(input: ContactValidationInput): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (input.full_name.trim().length < 2) {
    errors.full_name = 'Nama lengkap minimal terdiri dari 2 karakter.';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid (contoh: nama@perusahaan.co.id).';
  }

  if (input.phone.trim() && !PHONE_PATTERN.test(input.phone.trim())) {
    errors.phone = 'Format nomor telepon tidak valid.';
  }

  if (input.subject.trim().length < 3) {
    errors.subject = 'Subjek pesan minimal 3 karakter.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Isi pesan minimal 10 karakter agar dapat ditindaklanjuti.';
  }

  return errors;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}
