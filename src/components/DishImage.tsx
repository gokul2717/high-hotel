import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function DishImage({ src, alt, className = 'w-16 h-16' }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} shrink-0 rounded bg-[#E9F0EC] border border-[#D8E4DD] flex flex-col items-center justify-center text-[#1B5E43]`}
        aria-label={alt}
      >
        <Utensils className="w-5 h-5" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} shrink-0 rounded object-cover border border-[#D8E4DD] bg-[#E9F0EC]`}
    />
  );
}
