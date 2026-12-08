import React, { useState } from 'react';
import { Check, Upload } from 'lucide-react';
import { AudienceCategory, Garment, GarmentSize, OccasionType, TabKey } from '../types';
import { STUDIO_PRESET_IMAGES } from '../data/wearoraStore';
import { GarmentImage } from './GarmentImage';

interface ListClothesViewProps {
  ownerName: string;
  onAddGarment: (newGarment: Omit<Garment, 'id' | 'rentalsCount'>) => void;
  onNavigate: (tab: TabKey) => void;
}

const CATEGORIES: AudienceCategory[] = ['Women', 'Men', 'Kids'];
const OCCASIONS: OccasionType[] = [
  'Party Wear',
  'Wedding Collection',
  'Traditional Wear',
  'Formal Wear',
];
const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];

export const ListClothesView: React.FC<ListClothesViewProps> = ({
  ownerName,
  onAddGarment,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [priceInput, setPriceInput] = useState('349');
  const [category, setCategory] = useState<AudienceCategory>('Women');
  const [occasion, setOccasion] = useState<OccasionType>('Party Wear');
  const [sizes, setSizes] = useState<GarmentSize[]>(['S', 'M']);
  const [fabric, setFabric] = useState('Pure Silk Blend');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(STUDIO_PRESET_IMAGES[0].url);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const parsedPrice = Math.max(0, Number(priceInput) || 0);
  const estimatedMonthlyEarnings = parsedPrice * 8;

  const toggleSize = (size: GarmentSize) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.length > 1
          ? prev.filter((s) => s !== size)
          : prev
        : [...prev, size]
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage('Please enter a clothing name.');
      return;
    }
    if (parsedPrice < 50 || parsedPrice > 50000) {
      setErrorMessage('Daily rent must be between ₹50 and ₹50,000.');
      return;
    }

    setErrorMessage(null);
    onAddGarment({
      name: trimmedName,
      pricePerDay: parsedPrice,
      category,
      occasion,
      sizes,
      imageUrl,
      description:
        description.trim() ||
        `Carefully maintained ${trimmedName.toLowerCase()} ready for ${occasion.toLowerCase()} events.`,
      fabric: fabric.trim() || 'Curated Designer Textile',
      ownerName: ownerName || 'WEARORA Member',
      isUserListed: true,
      available: true,
      featured: true,
    });

    setSubmittedName(trimmedName);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#29251F]">
          List Your Clothes
        </h1>
        <p className="text-base text-[#5E564B]">
          Upload your clothes and start earning.
        </p>
      </section>

      {submittedName && (
        <div
          role="status"
          className="bg-white border border-[#B18A55]/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[#29251F] text-[#F5F0E8] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-4 h-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#29251F]">
                “{submittedName}” is now live on WEARORA
              </p>
              <p className="text-xs text-[#5E564B] mt-0.5">
                Renters can now discover and book this outfit in Explore and My Listings.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="px-4 py-2 rounded-lg bg-[#29251F] text-[#F5F0E8] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
            >
              Browse in Explore
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="px-4 py-2 rounded-lg border border-[#29251F]/20 text-[#29251F] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer hover:border-[#29251F]/40 transition-colors"
            >
              My Listings
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-[#29251F]/10 p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor="clothing-name" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Clothing Name
              </label>
              <input
                id="clothing-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ivory Silk Anarkali Gown"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F] placeholder:text-[#5E564B]/60"
              />
            </div>

            <div>
              <label htmlFor="daily-rent" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Rent per day (₹)
              </label>
              <input
                id="daily-rent"
                type="number"
                min={50}
                max={50000}
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="fabric-input" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Fabric / Material
              </label>
              <input
                id="fabric-input"
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                placeholder="e.g. Raw Silk, Wool, Linen"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
              />
            </div>

            <div>
              <label htmlFor="category-select" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Category
              </label>
              <select
                id="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as AudienceCategory)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F] cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="occasion-select" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Occasion
              </label>
              <select
                id="occasion-select"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as OccasionType)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F] cursor-pointer"
              >
                {OCCASIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#29251F] mb-2">
              Available Sizes
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map((size) => {
                const selected = sizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={`min-w-[44px] h-10 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                        : 'bg-[#FAF7F2] text-[#29251F] border-[#29251F]/15 hover:border-[#B18A55]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#29251F]">
                Garment Photography
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E6C3E] hover:text-[#29251F] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {STUDIO_PRESET_IMAGES.map((preset) => {
                const active = imageUrl === preset.url;
                return (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    title={preset.label}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      active ? 'border-[#29251F]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <GarmentImage
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="garment-desc" className="block text-xs font-semibold text-[#29251F] mb-1.5">
              Fit &amp; Styling Notes
            </label>
            <textarea
              id="garment-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share fit details, accessories included, or ideal occasions..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F] placeholder:text-[#5E564B]/60"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
          >
            Add Clothing
          </button>
        </form>

        {/* Live Listing Preview & Earnings Estimate */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#29251F]/10 overflow-hidden">
            <div className="aspect-[4/3] bg-[#EFE8DC]">
              <GarmentImage
                src={imageUrl}
                alt={name || 'Listing preview'}
                title={name || 'Your Outfit'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-2">
              <p className="text-xs font-medium text-[#5E564B]">
                <span>{category}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{occasion}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>Sizes {sizes.join(', ')}</span>
              </p>
              <h2 className="text-lg font-semibold text-[#29251F]">
                {name.trim() || 'Your Outfit Title'}
              </h2>
              <p className="text-base font-semibold text-[#8E6C3E] tabular-nums">
                ₹{parsedPrice.toLocaleString('en-IN')} / day
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#29251F]/10 p-6 space-y-3">
            <p className="text-xs font-medium text-[#5E564B]">
              Estimated Monthly Potential
            </p>
            <p className="font-display text-3xl font-semibold text-[#29251F] tabular-nums">
              ₹{estimatedMonthlyEarnings.toLocaleString('en-IN')} / month
            </p>
            <p className="text-sm text-[#5E564B] leading-relaxed">
              Based on 8 booked rental days per month at ₹{parsedPrice.toLocaleString('en-IN')}/day.
              WEARORA handles doorstep pickup, insured dry-cleaning, and payouts.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
