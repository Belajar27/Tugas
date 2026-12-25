import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../lib/placeholderData';
import { submitContactMessage } from '../lib/repository';
import { validateContactForm, type ContactValidationErrors } from '../lib/validators';
import { useCorporateData } from '../context/DataContext';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

const INITIAL_FORM = {
  full_name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const { setDataset, source } = useCorporateData();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof typeof INITIAL_FORM, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateContactForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitContactMessage(form);
      setDataset((prev) => ({ ...prev, contacts: [saved, ...prev.contacts] }));
      setForm(INITIAL_FORM);
      setErrors({});
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Gagal mengirim pesan: ${err.message}`
          : 'Terjadi kendala saat mengirim pesan. Silakan coba kembali.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumbLabel="Kontak"
        title="Hubungi Kami"
        description="Sampaikan pertanyaan umum, informasi kemitraan, atau korespondensi resmi kepada PT. Sorong Energi Tbk."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        <PlaceholderNotice message="Alamat kantor, nomor telepon, dan email yang ditampilkan di bawah ini merupakan data contoh sementara dan belum diverifikasi." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#0B1F46]">Kirim Pesan</h2>
            <p className="mt-2 text-sm text-slate-600">
              {source === 'supabase'
                ? 'Pesan Anda akan disimpan secara aman ke database Supabase.'
                : 'Mode pratinjau lokal aktif: pesan akan tersimpan di penyimpanan browser dan dapat ditinjau pada Panel Admin.'}
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Pesan berhasil dikirim.</p>
                  <p className="mt-1 text-emerald-800">
                    Terima kasih telah menghubungi kami. Tim administrasi dapat meninjau pesan
                    masuk melalui Panel Admin.
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Nama Lengkap <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="full_name"
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => handleChange('full_name', e.target.value)}
                    placeholder="Nama Anda"
                    aria-invalid={Boolean(errors.full_name)}
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-md outline-none transition-colors ${
                      errors.full_name ? 'border-red-500' : 'border-slate-300 focus:border-[#0866D9]'
                    }`}
                  />
                  {errors.full_name && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.full_name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Alamat Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="nama@perusahaan.co.id"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-md outline-none transition-colors ${
                      errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0866D9]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Nomor Telepon
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+62 812-xxxx-xxxx"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-md outline-none transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0866D9]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Instansi / Perusahaan
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={form.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="Opsional"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0866D9] rounded-md outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                  Subjek <span className="text-red-600">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Contoh: Permintaan Informasi Kerja Sama"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-2.5 text-sm bg-white border rounded-md outline-none transition-colors ${
                    errors.subject ? 'border-red-500' : 'border-slate-300 focus:border-[#0866D9]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                  Pesan <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tuliskan pesan atau pertanyaan Anda secara jelas..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-2.5 text-sm bg-white border rounded-md outline-none transition-colors resize-y ${
                    errors.message ? 'border-red-500' : 'border-slate-300 focus:border-[#0866D9]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md transition-colors"
              >
                {submitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>

          {/* Office Details & Map Placeholder */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="p-7 rounded-xl bg-[#F3F7FC] border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-[#0B1F46]">Informasi Kantor</h2>

              <div className="flex items-start gap-3.5 text-sm">
                <MapPin className="w-4 h-4 text-[#0866D9] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B1F46]">Alamat</p>
                  <p className="mt-1 text-slate-600 leading-relaxed">
                    {OFFICE_CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Mail className="w-4 h-4 text-[#0866D9] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B1F46]">Email</p>
                  <p className="mt-1 text-slate-600 break-all">{OFFICE_CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Phone className="w-4 h-4 text-[#0866D9] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B1F46]">Telepon</p>
                  <p className="mt-1 text-slate-600 tabular-nums">{OFFICE_CONTACT_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Clock className="w-4 h-4 text-[#0866D9] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B1F46]">Jam Layanan</p>
                  <p className="mt-1 text-slate-600 tabular-nums">{OFFICE_CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#F3F7FC]">
              <div className="relative h-64 flex flex-col items-center justify-center px-6 text-center bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px]">
                <div className="w-12 h-12 rounded-full bg-[#0B1F46] text-[#F59E0B] flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[#0B1F46]">
                  Placeholder Peta Lokasi Kantor
                </p>
                <p className="mt-1.5 text-xs text-slate-600 max-w-xs leading-relaxed">
                  Tautan peta interaktif (koordinat resmi) dapat disematkan setelah alamat
                  kantor PT. Sorong Energi Tbk. diverifikasi secara resmi.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
