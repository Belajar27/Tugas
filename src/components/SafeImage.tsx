import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { sanitizeImageUrl } from '../lib/validators';

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeImageUrl(src);

  if (!safeSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F46] via-[#102A5C] to-[#0866D9]/80 text-white/85 px-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 text-[#F59E0B]" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide max-w-[20ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
