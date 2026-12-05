import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  isCrest?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'school',
  isCrest = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isCrest) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`${className} flex items-center justify-center bg-light-primary text-gold-bright font-headline font-bold select-none`}
        >
          KIS
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary via-light-primary-container to-dark-background text-gold-tint p-6 text-center`}
      >
        <span className="material-symbols-outlined text-4xl text-gold-bright" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-headline text-title-md text-light-on-primary">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
