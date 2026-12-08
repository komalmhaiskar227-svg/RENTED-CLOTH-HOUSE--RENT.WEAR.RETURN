import React from 'react';
import { Garment } from '../types';
import { GarmentImage } from './GarmentImage';

interface GarmentCardProps {
  garment: Garment;
  onSelect: (garment: Garment) => void;
}

export const GarmentCard: React.FC<GarmentCardProps> = ({ garment, onSelect }) => {
  return (
    <article className="group bg-white rounded-xl border border-[#29251F]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(41,37,31,0.14)]">
      <button
        type="button"
        onClick={() => onSelect(garment)}
        className="text-left flex-1 flex flex-col cursor-pointer"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC]">
          <GarmentImage
            src={garment.imageUrl}
            alt={garment.name}
            title={garment.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#5E564B] mb-1">
              <span>{garment.category}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{garment.occasion}</span>
            </p>
            <h3 className="text-base font-semibold text-[#29251F] leading-snug">
              {garment.name}
            </h3>
          </div>

          <div className="pt-2 border-t border-[#29251F]/8 flex items-center justify-between gap-3">
            <span className="text-[15px] font-semibold text-[#8E6C3E] tabular-nums">
              ₹{garment.pricePerDay.toLocaleString('en-IN')} / day
            </span>
            <span className="text-xs font-medium text-[#29251F] group-hover:text-[#8E6C3E] transition-colors whitespace-nowrap shrink-0">
              {garment.available ? 'Select Dates →' : 'Currently Booked'}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
