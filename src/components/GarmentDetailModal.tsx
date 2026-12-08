import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Garment, GarmentSize } from '../types';
import { GarmentImage } from './GarmentImage';

interface GarmentDetailModalProps {
  garment: Garment | null;
  onClose: () => void;
  onAddToBag: (garment: Garment, size: GarmentSize, startDate: string, days: number) => void;
}

const CARE_FEE = 150;

function getDefaultStartDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().slice(0, 10);
}

export const GarmentDetailModal: React.FC<GarmentDetailModalProps> = ({
  garment,
  onClose,
  onAddToBag,
}) => {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    garment?.sizes[0] || 'M'
  );
  const [startDate, setStartDate] = useState<string>(getDefaultStartDate);
  const [days, setDays] = useState<number>(3);

  if (!garment) return null;

  const activeSize = garment.sizes.includes(selectedSize)
    ? selectedSize
    : garment.sizes[0];
  const rentSubtotal = garment.pricePerDay * days;
  const totalEstimate = rentSubtotal + CARE_FEE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-garment-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29251F]/50 backdrop-blur-[2px]"
    >
      <div className="bg-[#FAF7F2] rounded-2xl border border-[#29251F]/15 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#EFE8DC] min-h-[260px]">
            <GarmentImage
              src={garment.imageUrl}
              alt={garment.name}
              title={garment.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#5E564B]">
                    {garment.category} · {garment.occasion}
                  </p>
                  <h2
                    id="modal-garment-title"
                    className="font-display text-2xl font-semibold text-[#29251F] mt-1"
                  >
                    {garment.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close outfit details"
                  className="p-2 rounded-lg text-[#5E564B] hover:text-[#29251F] hover:bg-[#29251F]/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-lg font-semibold text-[#8E6C3E] tabular-nums">
                ₹{garment.pricePerDay.toLocaleString('en-IN')} / day
              </p>

              <p className="text-sm text-[#5E564B] leading-relaxed">
                {garment.description}
              </p>

              <p className="text-xs text-[#5E564B]">
                Fabric: <span className="font-medium text-[#29251F]">{garment.fabric}</span>
                <span className="mx-2">·</span>
                Wardrobe: <span className="font-medium text-[#29251F]">{garment.ownerName}</span>
              </p>

              {/* Size Picker */}
              <div>
                <span className="block text-xs font-semibold text-[#29251F] mb-2">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {garment.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-9 px-3 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        activeSize === size
                          ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                          : 'bg-white text-[#29251F] border-[#29251F]/15 hover:border-[#B18A55]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start Date & Rental Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rental-start" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                    Delivery Date
                  </label>
                  <input
                    id="rental-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#29251F]/15 text-xs font-medium text-[#29251F] tabular-nums"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#29251F] mb-1.5">
                    Rental Duration
                  </span>
                  <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white border border-[#29251F]/15">
                    <button
                      type="button"
                      onClick={() => setDays((d) => Math.max(1, d - 1))}
                      aria-label="Decrease rental days"
                      className="p-1 text-[#29251F] hover:text-[#8E6C3E] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-semibold text-[#29251F] tabular-nums">
                      {days} {days === 1 ? 'day' : 'days'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDays((d) => Math.min(14, d + 1))}
                      aria-label="Increase rental days"
                      className="p-1 text-[#29251F] hover:text-[#8E6C3E] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#29251F]/10 space-y-4">
              <div className="space-y-1.5 text-xs text-[#5E564B]">
                <div className="flex justify-between tabular-nums">
                  <span>
                    ₹{garment.pricePerDay.toLocaleString('en-IN')} × {days}{' '}
                    {days === 1 ? 'day' : 'days'}
                  </span>
                  <span>₹{rentSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between tabular-nums">
                  <span>Insured dry-cleaning &amp; steam care</span>
                  <span>₹{CARE_FEE}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#29251F] pt-1.5 border-t border-[#29251F]/10 tabular-nums">
                  <span>Estimated Total</span>
                  <span>₹{totalEstimate.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!garment.available}
                onClick={() => {
                  onAddToBag(garment, activeSize, startDate, days);
                  onClose();
                }}
                className="w-full py-3 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-semibold cursor-pointer hover:bg-[#3A342C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {garment.available ? 'Add to Rental Bag' : 'Currently Booked'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
