import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AudienceCategory, Garment, OccasionType } from '../types';
import { GarmentCard } from './GarmentCard';

interface ExploreViewProps {
  garments: Garment[];
  initialCategory?: AudienceCategory | 'All';
  onSelectGarment: (garment: Garment) => void;
}

const OCCASION_COLLECTIONS: {
  title: OccasionType | 'All';
  label: string;
  priceHint: string;
}[] = [
  { title: 'All', label: 'All Occasions', priceHint: 'From ₹199 / day' },
  { title: 'Wedding Collection', label: 'Wedding Collection', priceHint: 'From ₹299 / day' },
  { title: 'Party Wear', label: 'Party Wear', priceHint: 'From ₹199 / day' },
  { title: 'Traditional Wear', label: 'Traditional Wear', priceHint: 'From ₹249 / day' },
  { title: 'Formal Wear', label: 'Formal Wear', priceHint: 'From ₹399 / day' },
];

const AUDIENCE_FILTERS: (AudienceCategory | 'All')[] = ['All', 'Women', 'Men', 'Kids'];

export const ExploreView: React.FC<ExploreViewProps> = ({
  garments,
  initialCategory = 'All',
  onSelectGarment,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<AudienceCategory | 'All'>(initialCategory);
  const [sortOrder, setSortOrder] = useState<'featured' | 'low-high' | 'high-low'>('featured');

  const filteredGarments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = garments.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedOccasion !== 'All' && item.occasion !== selectedOccasion) return false;
      if (query) {
        const hay = `${item.name} ${item.occasion} ${item.category} ${item.fabric} ${item.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortOrder === 'low-high') {
      return [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    }
    if (sortOrder === 'high-low') {
      return [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    return list;
  }, [garments, searchQuery, selectedCategory, selectedOccasion, sortOrder]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedOccasion('All');
    setSelectedCategory('All');
    setSortOrder('featured');
  };

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#29251F]">
          Explore Clothes
        </h1>
        <p className="text-base text-[#5E564B]">
          Find outfits for every occasion.
        </p>
      </section>

      {/* Curated Occasion Shortcuts matching WEARORA collections */}
      <section aria-label="Curated occasion collections" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { occasion: 'Wedding Collection' as OccasionType, price: 'From ₹299 / day' },
          { occasion: 'Party Wear' as OccasionType, price: 'From ₹199 / day' },
          { occasion: 'Traditional Wear' as OccasionType, price: 'From ₹249 / day' },
        ].map((collection) => {
          const isActive = selectedOccasion === collection.occasion;
          return (
            <button
              key={collection.occasion}
              type="button"
              onClick={() =>
                setSelectedOccasion((prev) =>
                  prev === collection.occasion ? 'All' : collection.occasion
                )
              }
              className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                  : 'bg-white text-[#29251F] border-[#29251F]/10 hover:border-[#B18A55]'
              }`}
            >
              <p className="text-base font-semibold">{collection.occasion}</p>
              <p
                className={`text-sm font-medium mt-1 tabular-nums ${
                  isActive ? 'text-[#E2C9A3]' : 'text-[#8E6C3E]'
                }`}
              >
                {collection.price}
              </p>
            </button>
          );
        })}
      </section>

      {/* Search & Filter Toolbar */}
      <section className="space-y-4 pb-6 border-b border-[#29251F]/10">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5E564B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dresses, suits, silk, wedding..."
              aria-label="Search outfits"
              className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-white border border-[#29251F]/15 text-sm text-[#29251F] placeholder:text-[#5E564B]/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5E564B] hover:text-[#29251F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EBE3D5]">
              {AUDIENCE_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-white text-[#29251F] shadow-sm'
                      : 'text-[#5E564B] hover:text-[#29251F]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              aria-label="Sort garments"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'featured' | 'low-high' | 'high-low')}
              className="px-3 py-2 rounded-lg bg-white border border-[#29251F]/15 text-xs font-medium text-[#29251F] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {OCCASION_COLLECTIONS.map((occ) => (
            <button
              key={occ.title}
              type="button"
              onClick={() => setSelectedOccasion(occ.title)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                selectedOccasion === occ.title
                  ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                  : 'bg-white text-[#5E564B] border-[#29251F]/10 hover:text-[#29251F]'
              }`}
            >
              {occ.label}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog Grid */}
      {filteredGarments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#29251F]/10 p-12 text-center space-y-3">
          <p className="font-display text-xl font-semibold text-[#29251F]">
            No matching outfits found
          </p>
          <p className="text-sm text-[#5E564B]">
            Try clearing your filters or searching another fabric or occasion.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-2 px-5 py-2 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium cursor-pointer hover:bg-[#3A342C] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          <p className="text-sm text-[#5E564B] tabular-nums">
            Showing {filteredGarments.length} {filteredGarments.length === 1 ? 'outfit' : 'outfits'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGarments.map((garment) => (
              <GarmentCard
                key={garment.id}
                garment={garment}
                onSelect={onSelectGarment}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
