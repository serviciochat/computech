import { useState } from 'react';
import { Headphones, Laptop, Smartphone } from 'lucide-react';
import type { ProductCategory } from '../types';

interface ProductImageProps {
  src: string;
  alt: string;
  category: ProductCategory;
  accentColor: string;
  className?: string;
  imgClassName?: string;
  imageRef?: React.Ref<HTMLImageElement>;
}

function PantsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 3h12l1.5 18h-5l-2.5-10-2.5 10h-5L6 3z" />
      <path d="M6 7h12" />
    </svg>
  );
}

export function ProductImage({
  src,
  alt,
  category,
  accentColor,
  className = '',
  imgClassName = '',
  imageRef,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#EAEAE6] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
          style={{ backgroundColor: accentColor }}
        >
          {category === 'laptop' && <Laptop className="h-6 w-6" strokeWidth={1.7} />}
          {category === 'telefono' && <Smartphone className="h-6 w-6" strokeWidth={1.7} />}
          {category === 'audifono' && <Headphones className="h-6 w-6" strokeWidth={1.7} />}
        </div>
        <span className="line-clamp-2 text-[11px] font-medium text-neutral-600">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAEAE6] ${className}`}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-center ${imgClassName}`}
        draggable={false}
      />
    </div>
  );
}
