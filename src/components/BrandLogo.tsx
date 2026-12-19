import { useState } from 'react';
import { BRAND } from '../data/site';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-20 w-20 sm:h-24 sm:w-24',
};

export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full ring-2 ring-[#3B82F6]/45 shadow-[0_0_20px_rgba(59,130,246,0.3)] ${SIZE_CLASSES[size]} ${className}`}
    >
      {!failed ? (
        <img
          src={BRAND.logoPath}
          alt={BRAND.logoAlt}
          className="h-full w-full object-cover object-center"
          loading="eager"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-xs font-bold text-white"
          aria-label={BRAND.name}
        >
          PC
        </div>
      )}
    </div>
  );
}
