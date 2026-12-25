import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useCorporateData } from '../../context/DataContext';
import { deleteContactMessage, updateContactStatus } from '../../lib/repository';
import { formatIndonesianDate } from '../../lib/validators';
import type { ContactStatus } from '../../types/database';

const STATUS_OPTIONS: ContactStatus[] = ['Baru', 'Dibaca', 'Ditindaklanjuti', 'Diarsipkan'];

export function ContactsManager() {
  const { dataset, setDataset, refreshContacts } = useCorporateData();
  const [filter, setFilter] = useState<string>('Semua');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void refreshContacts()
      .catch((err) => {
        if (active) {
          setFeedback({
            type: 'err',
            text: err instanceof Error ? err.message : 'Gagal memuat pesan kontak.',
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshContacts]);

  const filtered = dataset.contacts.filter((msg) => filter === 'Semua' || msg.status === filter);

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    setFeedback(null);
    try {
      const updated = await updateContactStatus(id, status);
      setDataset((prev) => ({
        ...prev,
        contacts: prev.contacts.map((item) => (item.id === id ? updated : item)),
      }));
      setFeedback({ type: 'ok', text: `Status pesan diperbarui menjadi "${status}".` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal memperbarui status.',
      });
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteContactMessage(id);
      setDataset((prev) => ({
        ...prev,
        contacts: prev.contacts.filter((item) => item.id !== id),
      }));
      setFeedback({ type: 'ok', text: 'Pesan kontak berhasil dihapus.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menghapus pesan.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F46]">Pesan Kontak Masuk</h2>
          <p className="text-sm text-slate-600">Tinjau dan kelola pesan yang dikirim dari formulir halaman Kontak.</p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
          {['Semua', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === status ? 'bg-[#0B1F46] text-white' : 'text-slate-600 hover:bg-[#F3F7FC]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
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

      {loading ? (
        <div className="p-8 rounded-xl bg-white border border-slate-200 text-sm text-slate-500">
          Memuat daftar pesan...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-slate-200 text-center text-sm text-slate-500">
          Tidak ada pesan kontak untuk filter ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <article key={msg.id} className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#0B1F46]">{msg.subject}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{msg.full_name}</span>
                    {msg.company && <> · {msg.company}</>}
                    {' · '}
                    <span>{msg.email}</span>
                    {msg.phone && <> · <span className="tabular-nums">{msg.phone}</span></>}
                    {' · '}
                    <span className="tabular-nums">{formatIndonesianDate(msg.created_at)}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label={`Ubah status pesan ${msg.subject}`}
                    value={msg.status}
                    onChange={(e) => void handleStatusChange(msg.id, e.target.value as ContactStatus)}
                    className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white focus:border-[#0866D9] outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => void handleDelete(msg.id)}
                    aria-label={`Hapus pesan ${msg.subject}`}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
