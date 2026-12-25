import { Info } from 'lucide-react';

interface PlaceholderNoticeProps {
  message?: string;
}

export function PlaceholderNotice({
  message = 'Konten pada halaman ini merupakan data contoh (placeholder) yang belum diverifikasi secara resmi. Jangan dijadikan acuan hukum, keuangan, atau pernyataan resmi perusahaan.',
}: PlaceholderNoticeProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 p-4 rounded-lg bg-[#F3F7FC] border border-slate-200 text-sm text-slate-700"
    >
      <Info className="w-4 h-4 mt-0.5 text-[#0866D9] shrink-0" aria-hidden="true" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
