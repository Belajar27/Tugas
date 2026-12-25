import { useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useCorporateData } from '../../context/DataContext';
import { deleteGalleryItem, upsertGalleryItem } from '../../lib/repository';
import { SafeImage } from '../../components/SafeImage';
import { MEDIA_ASSETS } from '../../lib/placeholderData';
import type { GalleryItem } from '../../types/database';

const EMPTY_FORM = {
  id: '',
  title: '',
  category: 'Infrastruktur',
  caption: '',
  image_url: MEDIA_ASSETS.heroCoastal as string,
  taken_at: new Date().toISOString().slice(0, 10),
  is_published: true,
  is_placeholder: false,
};

export function GalleryManager() {
  const { dataset, setDataset } = useCorporateData();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openEdit = (item: GalleryItem) => {
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      caption: item.caption || '',
      image_url: item.image_url,
      taken_at: item.taken_at || '',
      is_published: item.is_published,
      is_placeholder: item.is_placeholder,
    });
    setEditing(true);
    setFeedback(null);
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await upsertGalleryItem({
        id: form.id || undefined,
        title: form.title,
        category: form.category,
        caption: form.caption || null,
        image_url: form.image_url,
        taken_at: form.taken_at || null,
        is_published: form.is_published,
        is_placeholder: form.is_placeholder,
      });
      setDataset((prev) => {
        const exists = prev.gallery.some((g) => g.id === saved.id);
        return {
          ...prev,
          gallery: exists
            ? prev.gallery.map((g) => (g.id === saved.id ? saved : g))
            : [saved, ...prev.gallery],
        };
      });
      setEditing(false);
      setFeedback({ type: 'ok', text: `Item galeri "${saved.title}" berhasil disimpan.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan item galeri.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteGalleryItem(id);
      setDataset((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((item) => item.id !== id),
      }));
      setFeedback({ type: 'ok', text: 'Item galeri berhasil dihapus.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menghapus item galeri.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F46]">Kelola Galeri</h2>
          <p className="text-sm text-slate-600">Atur dokumentasi visual yang tampil pada halaman Bisnis Kami.</p>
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
          Tambah Foto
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
              {form.id ? 'Sunting Dokumentasi' : 'Tambah Dokumentasi Baru'}
            </h3>
            <button type="button" onClick={() => setEditing(false)} aria-label="Tutup" className="p-1.5 text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Judul</label>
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
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">URL Gambar</label>
              <input
                type="text"
                required
                value={form.image_url}
                onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Tanggal</label>
              <input
                type="date"
                value={form.taken_at}
                onChange={(e) => setForm((p) => ({ ...p, taken_at: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
                />
                Tampilkan di halaman publik
              </label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Keterangan</label>
              <textarea
                rows={2}
                value={form.caption}
                onChange={(e) => setForm((p) => ({ ...p, caption: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button type="button" onClick={() => setEditing(false)} className="px-4 py-2 text-sm text-slate-600">
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md"
            >
              {saving ? 'Menyimpan...' : 'Simpan Foto'}
            </button>
          </div>
        </form>
      )}

      {dataset.gallery.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-slate-200 text-center text-sm text-slate-500">
          Belum ada item galeri.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dataset.gallery.map((item) => (
            <article key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100">
                <SafeImage src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs text-[#0866D9] font-medium">
                    {item.category} · {item.is_published ? 'Tampil' : 'Tersembunyi'}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[#0B1F46]">{item.title}</h3>
                  {item.caption && <p className="mt-1 text-xs text-slate-600">{item.caption}</p>}
                </div>
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0866D9]"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Sunting
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-red-600 ml-3"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
