import React, { useState } from 'react';
import { AudienceCategory, Garment, TabKey } from '../types';
import { HERO_IMAGE } from '../data/wearoraStore';
import { GarmentImage } from './GarmentImage';
import { GarmentCard } from './GarmentCard';

interface HomeViewProps {
  garments: Garment[];
  onSelectGarment: (garment: Garment) => void;
  onNavigate: (tab: TabKey, categoryFilter?: AudienceCategory | 'All') => void;
}

const CATEGORIES: { label: string; value: AudienceCategory | 'All'; subtitle: string }[] = [
  { label: 'All', value: 'All', subtitle: 'Full curated edit' },
  { label: 'Women', value: 'Women', subtitle: 'Gowns, sarees & tailoring' },
  { label: 'Men', value: 'Men', subtitle: 'Suits & regal sherwanis' },
  { label: 'Kids', value: 'Kids', subtitle: 'Festive organic sets' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  garments,
  onSelectGarment,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<AudienceCategory | 'All'>('All');

  const visibleGarments = garments.filter((item) => {
    if (!item.available) return false;
    if (selectedCategory === 'All') {
      return item.featured || item.isUserListed;
    }
    return item.category === selectedCategory;
  });

  const displayGarments =
    visibleGarments.length > 0
      ? visibleGarments.slice(0, 6)
      : garments.filter((item) => item.available).slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Storefront Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
          <p className="text-sm font-medium text-[#8E6C3E] tracking-wide mb-4">
            rent. wear. return.
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#29251F] text-balance mb-5">
            Wear more. Spend less.
          </h1>
          <p className="text-base sm:text-lg text-[#5E564B] leading-relaxed max-w-xl mb-8">
            Discover outfits worth renting. From sculpted evening silhouettes and bridal couture
            to tailored boardroom suits, borrow pieces from curated wardrobes across India.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="px-6 py-3 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
            >
              Explore Collection
            </button>
            <button
              type="button"
              onClick={() => onNavigate('list')}
              className="px-6 py-3 rounded-lg border border-[#29251F]/20 bg-white text-[#29251F] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:border-[#29251F]/40 transition-colors"
            >
              List Your Clothes
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#EFE8DC] border border-[#29251F]/10">
            <GarmentImage
              src={HERO_IMAGE}
              alt="Curated garments on a brass studio rack inside the WEARORA atelier"
              title="WEARORA Atelier Collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-Width Proof Strip Below Hero */}
      <section
        aria-label="Service highlights"
        className="border-y border-[#29251F]/10 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6"
      >
        <div>
          <p className="font-display text-xl font-semibold text-[#29251F] tabular-nums">
            From ₹199 / day
          </p>
          <p className="text-sm text-[#5E564B] mt-1">
            Transparent daily pricing with zero hidden deposits
          </p>
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-[#29251F]">
            48-Hour Delivery
          </p>
          <p className="text-sm text-[#5E564B] mt-1">
            Steamed, fitted, and delivered straight to your doorstep
          </p>
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-[#29251F]">
            Care &amp; Cleaning Included
          </p>
          <p className="text-sm text-[#5E564B] mt-1">
            Every return includes insured dry-cleaning and garment care
          </p>
        </div>
      </section>

      {/* Explore Categories */}
      <section aria-labelledby="categories-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="categories-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#29251F]"
            >
              Explore Categories
            </h2>
            <p className="text-sm text-[#5E564B] mt-1">
              Filter featured looks by wardrobe or browse the full catalog.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore', selectedCategory)}
            className="text-sm font-medium text-[#8E6C3E] hover:text-[#29251F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all outfits →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.value;
            return (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                    : 'bg-white text-[#29251F] border-[#29251F]/10 hover:border-[#B18A55]'
                }`}
              >
                <p className="text-base font-semibold">{category.label}</p>
                <p
                  className={`text-xs mt-1 ${
                    isActive ? 'text-[#E2C9A3]' : 'text-[#5E564B]'
                  }`}
                >
                  {category.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Collection */}
      <section aria-labelledby="featured-heading" className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="featured-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#29251F]"
          >
            Featured Collection
          </h2>
          <span className="text-sm text-[#5E564B] tabular-nums">
            {displayGarments.length} {displayGarments.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayGarments.map((garment) => (
            <GarmentCard
              key={garment.id}
              garment={garment}
              onSelect={onSelectGarment}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
