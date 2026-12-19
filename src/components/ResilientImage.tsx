import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#171922] via-[#0E1016] to-[#07080B] text-[#C9A45C]/60 ${className}`}
        aria-label={alt}
      >
        <Shield className="w-8 h-8 mb-2 stroke-[1.25]" />
        {fallbackLabel ? (
          <span className="font-display text-xs tracking-[0.2em] uppercase text-[#C9A45C]/70">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
