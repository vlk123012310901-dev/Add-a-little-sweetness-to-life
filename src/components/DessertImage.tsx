import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface DessertImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function DessertImage({ src, alt, className = '' }: DessertImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-secondary-container/60 text-primary/70 p-2 text-center select-none ${className}`}
      >
        <CakeSlice className="w-6 h-6 shrink-0" aria-hidden="true" />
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
