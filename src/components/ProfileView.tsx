import React, { useState } from 'react';
import { Check, RotateCcw, Trash2 } from 'lucide-react';
import { Booking, Garment, TabKey, UserProfile } from '../types';
import { GarmentImage } from './GarmentImage';

interface ProfileViewProps {
  garments: Garment[];
  bookings: Booking[];
  profile: UserProfile;
  onToggleAvailability: (garmentId: string) => void;
  onRemoveGarment: (garmentId: string) => void;
  onMarkBookingReturned: (bookingId: string) => void;
  onSaveProfile: (profile: UserProfile) => void;
  onResetDemo: () => void;
  onNavigate: (tab: TabKey) => void;
}

type ProfileSection = 'listings' | 'bookings' | 'earnings' | 'settings';

const PROFILE_TABS: { key: ProfileSection; label: string; summary: string }[] = [
  { key: 'listings', label: 'My Listings', summary: 'Manage wardrobe items' },
  { key: 'bookings', label: 'My Bookings', summary: 'Track active & past rentals' },
  { key: 'earnings', label: 'My Earnings', summary: 'Payouts & rental ledger' },
  { key: 'settings', label: 'Settings', summary: 'Account & delivery details' },
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  garments,
  bookings,
  profile,
  onToggleAvailability,
  onRemoveGarment,
  onMarkBookingReturned,
  onSaveProfile,
  onResetDemo,
  onNavigate,
}) => {
  const [section, setSection] = useState<ProfileSection>('listings');
  const [draftProfile, setDraftProfile] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const myListings = garments.filter((item) => item.isUserListed);

  const totalRentalEarned = myListings.reduce(
    (sum, item) => sum + item.pricePerDay * item.rentalsCount * 2,
    0
  );
  const totalBookingsPaid = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draftProfile);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-10">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#29251F]">
            My Account
          </h1>
          <p className="text-base text-[#5E564B]">
            Welcome to WEARORA, {profile.name}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('list')}
          className="self-start sm:self-auto px-5 py-2.5 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
        >
          + List New Outfit
        </button>
      </section>

      {/* 4 Account Section Tabs matching WEARORA ProfileScreen */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PROFILE_TABS.map((tab) => {
          const isActive = section === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSection(tab.key)}
              className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#29251F] text-[#F5F0E8] border-[#29251F]'
                  : 'bg-white text-[#29251F] border-[#29251F]/10 hover:border-[#B18A55]'
              }`}
            >
              <p className="text-base font-semibold">{tab.label}</p>
              <p
                className={`text-xs mt-1 ${
                  isActive ? 'text-[#E2C9A3]' : 'text-[#8E6C3E]'
                }`}
              >
                {tab.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Section Content */}
      {section === 'listings' && (
        <section aria-label="My Listings" className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#29251F]">
              My Listings
            </h2>
            <span className="text-sm text-[#5E564B] tabular-nums">
              {myListings.length} {myListings.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {myListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#29251F]/10 p-10 text-center space-y-3">
              <p className="font-display text-xl font-semibold text-[#29251F]">
                You haven’t listed any outfits yet
              </p>
              <p className="text-sm text-[#5E564B]">
                Share pieces from your wardrobe and earn daily rental income.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('list')}
                className="px-5 py-2.5 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium cursor-pointer"
              >
                Add Clothing
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {myListings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#29251F]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#EFE8DC] shrink-0">
                      <GarmentImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-[#5E564B]">
                        {item.category} · {item.occasion} · {item.available ? 'Available' : 'Paused'}
                      </p>
                      <h3 className="text-base font-semibold text-[#29251F] mt-0.5">
                        {item.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#8E6C3E] tabular-nums">
                        ₹{item.pricePerDay.toLocaleString('en-IN')} / day
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleAvailability(item.id)}
                      className="px-4 py-2 rounded-lg border border-[#29251F]/15 text-xs font-medium text-[#29251F] hover:border-[#29251F]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {item.available ? 'Pause Listing' : 'Make Available'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveGarment(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 rounded-lg border border-[#29251F]/15 text-[#5E564B] hover:text-red-700 hover:border-red-300 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {section === 'bookings' && (
        <section aria-label="My Bookings" className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#29251F]">
              My Bookings
            </h2>
            <span className="text-sm text-[#5E564B] tabular-nums">
              {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
            </span>
          </div>

          {bookings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#29251F]/10 p-10 text-center space-y-3">
              <p className="font-display text-xl font-semibold text-[#29251F]">
                No rentals booked yet
              </p>
              <p className="text-sm text-[#5E564B]">
                Explore curated outfits to schedule your first rental delivery.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="px-5 py-2.5 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium cursor-pointer"
              >
                Explore Outfits
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl border border-[#29251F]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#EFE8DC] shrink-0">
                      <GarmentImage
                        src={booking.garmentImage}
                        alt={booking.garmentName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-[#5E564B] tabular-nums">
                        Order #{booking.orderNumber} · {booking.status} · Size {booking.size}
                      </p>
                      <h3 className="text-base font-semibold text-[#29251F] mt-0.5">
                        {booking.garmentName}
                      </h3>
                      <p className="text-xs text-[#5E564B] mt-0.5 tabular-nums">
                        Starts {booking.startDate} · {booking.days}{' '}
                        {booking.days === 1 ? 'day' : 'days'} · Total ₹
                        {booking.totalAmount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {booking.status !== 'Returned' ? (
                      <button
                        type="button"
                        onClick={() => onMarkBookingReturned(booking.id)}
                        className="px-4 py-2 rounded-lg bg-[#29251F] text-[#F5F0E8] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
                      >
                        Mark Returned
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-[#5E564B]">
                        Returned &amp; Cleaned
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {section === 'earnings' && (
        <section aria-label="My Earnings" className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#29251F]">
            My Earnings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#29251F]/10 p-5">
              <p className="text-xs font-medium text-[#5E564B]">Total Earned</p>
              <p className="font-display text-3xl font-semibold text-[#29251F] mt-1 tabular-nums">
                ₹{totalRentalEarned.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#29251F]/10 p-5">
              <p className="text-xs font-medium text-[#5E564B]">Active Listings</p>
              <p className="font-display text-3xl font-semibold text-[#29251F] mt-1 tabular-nums">
                {myListings.filter((i) => i.available).length}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#29251F]/10 p-5">
              <p className="text-xs font-medium text-[#5E564B]">My Rental Spend</p>
              <p className="font-display text-3xl font-semibold text-[#8E6C3E] mt-1 tabular-nums">
                ₹{totalBookingsPaid.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#29251F]/10 overflow-hidden">
            <div className="px-5 py-4 border-b border-[#29251F]/10">
              <h3 className="text-sm font-semibold text-[#29251F]">
                Earnings by Listed Garment
              </h3>
            </div>
            {myListings.length === 0 ? (
              <p className="p-6 text-sm text-[#5E564B]">
                List clothes in your wardrobe to start tracking payouts here.
              </p>
            ) : (
              <div className="divide-y divide-[#29251F]/10">
                {myListings.map((item) => {
                  const estEarned = item.pricePerDay * item.rentalsCount * 2;
                  return (
                    <div
                      key={item.id}
                      className="px-5 py-4 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#29251F]">{item.name}</p>
                        <p className="text-xs text-[#5E564B] tabular-nums">
                          {item.rentalsCount} completed rentals · ₹{item.pricePerDay.toLocaleString('en-IN')} / day
                        </p>
                      </div>
                      <p className="font-semibold text-[#29251F] tabular-nums">
                        ₹{estEarned.toLocaleString('en-IN')}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {section === 'settings' && (
        <section aria-label="Settings" className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#29251F]">
            Settings
          </h2>

          <form
            onSubmit={handleProfileSave}
            className="bg-white rounded-2xl border border-[#29251F]/10 p-6 sm:p-8 max-w-2xl space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={draftProfile.name}
                  onChange={(e) => setDraftProfile({ ...draftProfile, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
                />
              </div>
              <div>
                <label htmlFor="profile-phone" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="profile-phone"
                  type="text"
                  value={draftProfile.phone}
                  onChange={(e) => setDraftProfile({ ...draftProfile, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
                />
              </div>
              <div>
                <label htmlFor="profile-email" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={draftProfile.email}
                  onChange={(e) => setDraftProfile({ ...draftProfile, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
                />
              </div>
              <div>
                <label htmlFor="profile-city" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                  City
                </label>
                <input
                  id="profile-city"
                  type="text"
                  value={draftProfile.city}
                  onChange={(e) => setDraftProfile({ ...draftProfile, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="profile-address" className="block text-xs font-semibold text-[#29251F] mb-1.5">
                Default Delivery Address
              </label>
              <textarea
                id="profile-address"
                rows={2}
                value={draftProfile.address}
                onChange={(e) => setDraftProfile({ ...draftProfile, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#29251F]/15 bg-[#FAF7F2] text-sm text-[#29251F]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-semibold cursor-pointer hover:bg-[#3A342C] transition-colors"
                >
                  Save Settings
                </button>
                {savedNotice && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8E6C3E]">
                    <Check className="w-3.5 h-3.5" />
                    Saved
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onResetDemo}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#29251F]/15 text-xs font-medium text-[#5E564B] hover:text-[#29251F] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Catalog
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
};
