import { useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useCorporateData } from '../../context/DataContext';
import { deleteNewsArticle, upsertNewsArticle } from '../../lib/repository';
import { MEDIA_ASSETS } from '../../lib/placeholderData';
import { formatIndonesianDate } from '../../lib/validators';
import type { NewsArticle, NewsCategory } from '../../types/database';

const CATEGORIES: NewsCategory[] = [
  'Perusahaan',
  'Operasional',
  'Keberlanjutan',
  'Tata Kelola',
  'Pengumuman',
];

const EMPTY_FORM = {
  id: '',
  title: '',
  category: 'Perusahaan' as NewsCategory,
  excerpt: '',
  content: '',
  featured_image: MEDIA_ASSETS.heroCoastal as string,
  author_name: 'Redaksi Korporat [Placeholder]',
  published_at: new Date().toISOString().slice(0, 10),
  is_published: true,
  is_placeholder: false,
};

export function NewsManager() {
  const { dataset, setDataset } = useCorporateData();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, published_at: new Date().toISOString().slice(0, 10) });
    setEditing(true);
    setFeedback(null);
  };

  const openEdit = (article: NewsArticle) => {
    setForm({
      id: article.id,
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content,
      featured_image: article.featured_image || '',
      author_name: article.author_name,
      published_at: article.published_at,
      is_published: article.is_published,
      is_placeholder: article.is_placeholder,
    });
    setEditing(true);
    setFeedback(null);
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) {
      setFeedback({ type: 'err', text: 'Judul, ringkasan, dan isi berita wajib diisi.' });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await upsertNewsArticle({
        id: form.id || undefined,
        title: form.title,
        category: form.category,
        excerpt: form.excerpt,
        content: form.content,
        featured_image: form.featured_image || null,
        author_name: form.author_name,
        published_at: form.published_at,
        is_published: form.is_published,
        is_placeholder: form.is_placeholder,
      });
      setDataset((prev) => {
        const exists = prev.news.some((item) => item.id === saved.id);
        return {
          ...prev,
          news: exists
            ? prev.news.map((item) => (item.id === saved.id ? saved : item))
            : [saved, ...prev.news],
        };
      });
      setEditing(false);
      setFeedback({ type: 'ok', text: `Berita "${saved.title}" berhasil disimpan.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan berita.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteNewsArticle(id);
      setDataset((prev) => ({
        ...prev,
        news: prev.news.filter((item) => item.id !== id),
      }));
      setConfirmDeleteId(null);
      setFeedback({ type: 'ok', text: 'Berita berhasil dihapus.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menghapus berita.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F46]">Kelola Berita</h2>
          <p className="text-sm text-slate-600">Tambah, sunting, terbitkan, atau hapus artikel berita perusahaan.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Tambah Berita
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
        <form
          onSubmit={handleSave}
          className="p-6 rounded-xl bg-white border border-slate-200 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#0B1F46]">
              {form.id ? 'Sunting Berita' : 'Berita Baru'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(false)}
              aria-label="Tutup formulir berita"
              className="p-1.5 text-slate-500 hover:text-[#0B1F46]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Judul Berita</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as NewsCategory }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none bg-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Tanggal Terbit</label>
              <input
                type="date"
                required
                value={form.published_at}
                onChange={(e) => setForm((p) => ({ ...p, published_at: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Penulis</label>
              <input
                type="text"
                value={form.author_name}
                onChange={(e) => setForm((p) => ({ ...p, author_name: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">URL Gambar Utama</label>
              <input
                type="text"
                value={form.featured_image}
                onChange={(e) => setForm((p) => ({ ...p, featured_image: e.target.value }))}
                placeholder="https://... atau /src/assets/images/..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Ringkasan</label>
              <textarea
                rows={2}
                required
                value={form.excerpt}
                onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Isi Artikel</label>
              <textarea
                rows={5}
                required
                value={form.content}
                onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
              />
              Terbitkan ke publik
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_placeholder}
                onChange={(e) => setForm((p) => ({ ...p, is_placeholder: e.target.checked }))}
              />
              Tandai sebagai placeholder
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0B1F46]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md transition-colors"
            >
              {saving ? 'Menyimpan...' : 'Simpan Berita'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[680px]">
          <thead className="bg-[#F3F7FC] text-xs font-semibold text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Judul</th>
              <th className="px-4 py-3.5">Kategori</th>
              <th className="px-4 py-3.5">Tanggal</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dataset.news.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                  Belum ada data berita.
                </td>
              </tr>
            ) : (
              dataset.news.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-medium text-[#0B1F46] max-w-xs truncate">
                    {item.title}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{item.category}</td>
                  <td className="px-4 py-3.5 text-slate-600 tabular-nums whitespace-nowrap">
                    {formatIndonesianDate(item.published_at)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-xs font-medium text-slate-700">
                    {item.is_published ? 'Terbit' : 'Draf'}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    {confirmDeleteId === item.id ? (
                      <div className="inline-flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => void handleDelete(item.id)}
                          className="font-semibold text-red-700 hover:underline"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-slate-500 hover:text-slate-800"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Sunting ${item.title}`}
                          className="p-1.5 text-slate-500 hover:text-[#0866D9]"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label={`Hapus ${item.title}`}
                          className="p-1.5 text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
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
