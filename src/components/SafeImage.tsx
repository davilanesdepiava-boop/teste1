import { useState } from 'react';
import { CupSoda } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#35105F] via-[#6825A5] to-[#8B3DD1] text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <CupSoda className="w-10 h-10 text-[#C69AEF] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-center text-[#FFF5E8]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F5EAE0] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#EFE1D4] via-[#F7EDE2] to-[#E6D3F5] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
