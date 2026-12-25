import { useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useCorporateData } from '../../context/DataContext';
import { deleteCareerOpening, upsertCareerOpening } from '../../lib/repository';
import { formatIndonesianDate } from '../../lib/validators';
import type { CareerOpening, EmploymentType } from '../../types/database';

const TYPES: EmploymentType[] = ['Penuh Waktu', 'Kontrak', 'Magang'];

const EMPTY_FORM = {
  id: '',
  title: '',
  department: '',
  location: 'Sorong, Papua Barat Daya [Placeholder]',
  employment_type: 'Penuh Waktu' as EmploymentType,
  level: 'Profesional',
  deadline: '',
  summary: '',
  responsibilitiesText: '',
  qualificationsText: '',
  application_email: 'karier@contoh-sorongenergi.example',
  is_active: true,
  is_placeholder: false,
};

export function CareersManager() {
  const { dataset, setDataset } = useCorporateData();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openEdit = (job: CareerOpening) => {
    setForm({
      id: job.id,
      title: job.title,
      department: job.department,
      location: job.location,
      employment_type: job.employment_type,
      level: job.level,
      deadline: job.deadline || '',
      summary: job.summary,
      responsibilitiesText: job.responsibilities.join('\n'),
      qualificationsText: job.qualifications.join('\n'),
      application_email: job.application_email,
      is_active: job.is_active,
      is_placeholder: job.is_placeholder,
    });
    setEditing(true);
    setFeedback(null);
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await upsertCareerOpening({
        id: form.id || undefined,
        title: form.title,
        department: form.department,
        location: form.location,
        employment_type: form.employment_type,
        level: form.level,
        deadline: form.deadline || null,
        summary: form.summary,
        responsibilities: form.responsibilitiesText.split('\n').map((s) => s.trim()).filter(Boolean),
        qualifications: form.qualificationsText.split('\n').map((s) => s.trim()).filter(Boolean),
        application_email: form.application_email,
        is_active: form.is_active,
        is_placeholder: form.is_placeholder,
      });
      setDataset((prev) => {
        const exists = prev.careers.some((c) => c.id === saved.id);
        return {
          ...prev,
          careers: exists
            ? prev.careers.map((c) => (c.id === saved.id ? saved : c))
            : [saved, ...prev.careers],
        };
      });
      setEditing(false);
      setFeedback({ type: 'ok', text: `Lowongan "${saved.title}" berhasil disimpan.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan lowongan.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteCareerOpening(id);
      setDataset((prev) => ({
        ...prev,
        careers: prev.careers.filter((item) => item.id !== id),
      }));
      setFeedback({ type: 'ok', text: 'Lowongan berhasil dihapus.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menghapus lowongan.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F46]">Kelola Lowongan Karier</h2>
          <p className="text-sm text-slate-600">Tambah, perbarui, atau tutup informasi lowongan pekerjaan.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_FORM);
            setEditing(true);
            setFeedback(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Tambah Lowongan
        </button>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'err' ? 'alert' : 'status'}
          className={`p-3.5 rounded-lg border text-sm ${
            feedback.type === 'err'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#0B1F46]">
              {form.id ? 'Sunting Lowongan' : 'Lowongan Baru'}
            </h3>
            <button type="button" onClick={() => setEditing(false)} aria-label="Tutup" className="p-1.5 text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Judul Posisi</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Departemen</label>
              <input
                type="text"
                required
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Lokasi</label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Tipe Pekerjaan</label>
              <select
                value={form.employment_type}
                onChange={(e) => setForm((p) => ({ ...p, employment_type: e.target.value as EmploymentType }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md bg-white focus:border-[#0866D9] outline-none"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Batas Lamaran</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm((p) => ({ ...p, deadline: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Level</label>
              <input
                type="text"
                value={form.level}
                onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Email Tujuan Lamaran</label>
              <input
                type="email"
                required
                value={form.application_email}
                onChange={(e) => setForm((p) => ({ ...p, application_email: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Ringkasan</label>
              <textarea
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Tanggung Jawab (satu poin per baris)</label>
              <textarea
                rows={4}
                value={form.responsibilitiesText}
                onChange={(e) => setForm((p) => ({ ...p, responsibilitiesText: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Kualifikasi (satu poin per baris)</label>
              <textarea
                rows={4}
                value={form.qualificationsText}
                onChange={(e) => setForm((p) => ({ ...p, qualificationsText: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.checked }))}
            />
            Lowongan aktif ditampilkan ke publik
          </label>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button type="button" onClick={() => setEditing(false)} className="px-4 py-2 text-sm text-slate-600">
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md"
            >
              {saving ? 'Menyimpan...' : 'Simpan Lowongan'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[680px]">
          <thead className="bg-[#F3F7FC] text-xs font-semibold text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Posisi</th>
              <th className="px-4 py-3.5">Departemen</th>
              <th className="px-4 py-3.5">Tipe</th>
              <th className="px-4 py-3.5">Batas Lamaran</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dataset.careers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                  Belum ada data lowongan.
                </td>
              </tr>
            ) : (
              dataset.careers.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-medium text-[#0B1F46]">{job.title}</td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{job.department}</td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{job.employment_type}</td>
                  <td className="px-4 py-3.5 text-slate-600 tabular-nums whitespace-nowrap">
                    {formatIndonesianDate(job.deadline)}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-slate-700 whitespace-nowrap">
                    {job.is_active ? 'Aktif' : 'Ditutup'}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(job)}
                        aria-label={`Sunting ${job.title}`}
                        className="p-1.5 text-slate-500 hover:text-[#0866D9]"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(job.id)}
                        aria-label={`Hapus ${job.title}`}
                        className="p-1.5 text-slate-500 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
