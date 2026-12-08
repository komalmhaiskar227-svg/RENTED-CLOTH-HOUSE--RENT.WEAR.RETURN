import React, { useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { BagItem, Garment, UserProfile } from '../types';
import { GarmentImage } from './GarmentImage';

interface RentalBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bagItems: BagItem[];
  garments: Garment[];
  profile: UserProfile;
  onUpdateDays: (bagItemId: string, days: number) => void;
  onRemoveItem: (bagItemId: string) => void;
  onConfirmCheckout: (details: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => string;
}

const CARE_FEE_PER_ITEM = 150;

export const RentalBagDrawer: React.FC<RentalBagDrawerProps> = ({
  isOpen,
  onClose,
  bagItems,
  garments,
  profile,
  onUpdateDays,
  onRemoveItem,
  onConfirmCheckout,
}) => {
  const [customerName, setCustomerName] = useState(profile.name);
  const [customerPhone, setCustomerPhone] = useState(profile.phone);
  const [deliveryAddress, setDeliveryAddress] = useState(profile.address);
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  if (!isOpen) return null;

  const resolvedItems = bagItems
    .map((item) => {
      const garment = garments.find((g) => g.id === item.garmentId);
      return garment ? { item, garment } : null;
    })
    .filter((entry): entry is { item: BagItem; garment: Garment } => entry !== null);

  const rentalSubtotal = resolvedItems.reduce(
    (sum, { item, garment }) => sum + garment.pricePerDay * item.days,
    0
  );
  const careSubtotal = resolvedItems.length * CARE_FEE_PER_ITEM;
  const grandTotal = rentalSubtotal + careSubtotal;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setFormError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    setFormError(null);
    const orderNumber = onConfirmCheckout({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
    });
    setConfirmedOrderNumber(orderNumber);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rental Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#29251F]/45 backdrop-blur-[1px]"
    >
      <div className="bg-[#FAF7F2] w-full max-w-md h-full flex flex-col border-l border-[#29251F]/15 shadow-2xl">
        <div className="px-6 py-5 border-b border-[#29251F]/10 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#29251F]">
              Rental Bag
            </h2>
            <p className="text-xs text-[#5E564B] tabular-nums">
              {resolvedItems.length} {resolvedItems.length === 1 ? 'outfit' : 'outfits'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrderNumber(null);
              onClose();
            }}
            aria-label="Close rental bag"
            className="p-2 rounded-lg text-[#5E564B] hover:text-[#29251F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrderNumber ? (
            <div className="bg-white rounded-xl border border-[#B18A55]/40 p-6 space-y-3 text-center">
              <div className="w-10 h-10 rounded-full bg-[#29251F] text-[#F5F0E8] flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#29251F]">
                Order #{confirmedOrderNumber} Confirmed
              </h3>
              <p className="text-sm text-[#5E564B]">
                Your rental garments are being steamed and prepared for doorstep delivery. You can track them anytime under My Bookings.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrderNumber(null);
                  onClose();
                }}
                className="mt-2 px-5 py-2.5 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : resolvedItems.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-display text-lg font-semibold text-[#29251F]">
                Your rental bag is empty
              </p>
              <p className="text-sm text-[#5E564B]">
                Select any outfit from Home or Explore to pick your delivery dates.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {resolvedItems.map(({ item, garment }) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-[#29251F]/10 p-4 flex gap-3.5"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFE8DC] shrink-0">
                      <GarmentImage
                        src={garment.imageUrl}
                        alt={garment.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#29251F] truncate">
                          {garment.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${garment.name}`}
                          className="text-[#5E564B] hover:text-red-700 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5E564B] mt-0.5 tabular-nums">
                        Size {item.size} · Starts {item.startDate}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md border border-[#29251F]/15 bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => onUpdateDays(item.id, Math.max(1, item.days - 1))}
                            aria-label="Decrease days"
                            className="p-0.5 text-[#29251F] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold text-[#29251F] tabular-nums">
                            {item.days}d
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateDays(item.id, Math.min(14, item.days + 1))}
                            aria-label="Increase days"
                            className="p-0.5 text-[#29251F] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#8E6C3E] tabular-nums">
                          ₹{(garment.pricePerDay * item.days).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2 border-t border-[#29251F]/10">
                <h3 className="text-sm font-semibold text-[#29251F]">
                  Delivery Details (Pay on Delivery or Pickup)
                </h3>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#29251F]/15 text-sm text-[#29251F]"
                />
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#29251F]/15 text-sm text-[#29251F]"
                />
                <textarea
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Street, City & Postal Code"
                  aria-label="Delivery Address"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#29251F]/15 text-sm text-[#29251F]"
                />
                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {resolvedItems.length > 0 && !confirmedOrderNumber && (
          <div className="px-6 py-5 border-t border-[#29251F]/10 bg-white space-y-3">
            <div className="space-y-1 text-xs text-[#5E564B]">
              <div className="flex justify-between tabular-nums">
                <span>Rental subtotal</span>
                <span>₹{rentalSubtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between tabular-nums">
                <span>Care &amp; dry-cleaning ({resolvedItems.length}×)</span>
                <span>₹{careSubtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#29251F] pt-1.5 border-t border-[#29251F]/10 tabular-nums">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-semibold cursor-pointer hover:bg-[#3A342C] transition-colors"
            >
              Confirm Rental Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
