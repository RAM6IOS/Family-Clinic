import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  isLogo?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Family Clinic',
  fallbackIcon = 'local_hospital',
  isLogo = false,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isLogo) {
      return (
        <span className="inline-flex items-center gap-2 font-headline text-title-md text-light-primary whitespace-nowrap shrink-0">
          <span className="w-9 h-9 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              medical_services
            </span>
          </span>
          <span>Family Clinic</span>
        </span>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-turquoise-tint via-light-surface-container-low to-brand-turquoise-soft/50 text-light-primary p-6 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-light-surface border border-brand-turquoise-soft flex items-center justify-center">
          <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-title text-title-md text-light-on-surface">{fallbackLabel}</span>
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
