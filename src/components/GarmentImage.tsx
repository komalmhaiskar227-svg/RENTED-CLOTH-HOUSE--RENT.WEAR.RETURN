import React, { useState } from 'react';
import { Shirt } from 'lucide-react';

interface GarmentImageProps {
  src: string;
  alt: string;
  className?: string;
  title?: string;
}

export const GarmentImage: React.FC<GarmentImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  title,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE8DC] via-[#E7DDD0] to-[#DDD0BE] text-[#29251F]/70 p-6 text-center"
      >
        <Shirt className="w-8 h-8 mb-2 text-[#B18A55]" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium text-[#29251F]">
          {title || 'WEARORA Curated Piece'}
        </span>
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
};
