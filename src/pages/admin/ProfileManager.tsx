import { useState, type FormEvent } from 'react';
import { useCorporateData } from '../../context/DataContext';
import { updateProfileSection } from '../../lib/repository';

const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero Beranda',
  company_intro: 'Pengantar Perusahaan',
  history: 'Sejarah Perusahaan',
  vision: 'Visi',
  mission: 'Misi (satu poin per baris)',
};

export function ProfileManager() {
  const { dataset, setDataset } = useCorporateData();
  const [selectedKey, setSelectedKey] = useState<string>(
    dataset.profiles[0]?.section_key || 'hero'
  );
  const currentSection = dataset.profiles.find((p) => p.section_key === selectedKey);

  const [title, setTitle] = useState(currentSection?.title || '');
  const [subtitle, setSubtitle] = useState(currentSection?.subtitle || '');
  const [content, setContent] = useState(currentSection?.content || '');
  const [isPlaceholder, setIsPlaceholder] = useState(currentSection?.is_placeholder ?? true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSelectSection = (key: string) => {
    setSelectedKey(key);
    const target = dataset.profiles.find((p) => p.section_key === key);
    setTitle(target?.title || '');
    setSubtitle(target?.subtitle || '');
    setContent(target?.content || '');
    setIsPlaceholder(target?.is_placeholder ?? true);
    setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await updateProfileSection(selectedKey, {
        title,
        subtitle: subtitle || null,
        content,
        is_placeholder: isPlaceholder,
      });
      setDataset((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) => (p.section_key === saved.section_key ? saved : p)),
      }));
      setFeedback({ type: 'ok', text: `Bagian "${SECTION_LABELS[selectedKey] || selectedKey}" berhasil diperbarui.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan perubahan profil.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#0B1F46]">Kelola Profil Perusahaan</h2>
        <p className="text-sm text-slate-600">
          Perbarui teks hero beranda, profil singkat, sejarah, visi, dan misi perusahaan.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1.5 bg-white border border-slate-200 rounded-lg w-fit">
        {dataset.profiles.map((section) => (
          <button
            key={section.section_key}
            type="button"
            onClick={() => handleSelectSection(section.section_key)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedKey === section.section_key
                ? 'bg-[#0B1F46] text-white'
                : 'text-slate-600 hover:bg-[#F3F7FC]'
            }`}
          >
            {SECTION_LABELS[section.section_key] || section.section_key}
          </button>
        ))}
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

      <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-white border border-slate-200 space-y-5 max-w-3xl">
        <div>
          <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Judul</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Subjudul (Opsional)</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1F46] mb-1">Isi Konten</label>
          <textarea
            rows={6}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
          />
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isPlaceholder}
            onChange={(e) => setIsPlaceholder(e.target.checked)}
          />
          Tandai masih sebagai konten placeholder
        </label>

        <div className="pt-3 border-t border-slate-100">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md transition-colors"
          >
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </form>
    </div>
  );
}
