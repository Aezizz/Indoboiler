import { useState } from 'react';
import { Factory } from 'lucide-react';

export interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  placeholderLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  placeholderLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-navy-900 text-slate-300 border border-navy-800 ${className}`}
      >
        <Factory className="w-6 h-6 text-safety-500 mb-1" aria-hidden="true" />
        <span className="text-[11px] font-medium tracking-wide uppercase text-slate-300 px-2 text-center">
          {placeholderLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}
