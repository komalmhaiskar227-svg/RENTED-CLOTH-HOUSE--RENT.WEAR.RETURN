import { useEffect, useState } from 'react';
import { AudienceCategory, BagItem, Booking, Garment, GarmentSize, TabKey, UserProfile } from './types';
import {
  loadBag,
  loadBookings,
  loadGarments,
  loadProfile,
  resetWearoraStorage,
  saveBag,
  saveBookings,
  saveGarments,
  saveProfile,
} from './data/wearoraStore';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { ListClothesView } from './components/ListClothesView';
import { ProfileView } from './components/ProfileView';
import { GarmentDetailModal } from './components/GarmentDetailModal';
import { RentalBagDrawer } from './components/RentalBagDrawer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [exploreCategory, setExploreCategory] = useState<AudienceCategory | 'All'>('All');
  const [garments, setGarments] = useState<Garment[]>(() => loadGarments());
  const [bagItems, setBagItems] = useState<BagItem[]>(() => loadBag());
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());

  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    saveGarments(garments);
  }, [garments]);

  useEffect(() => {
    saveBag(bagItems);
  }, [bagItems]);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const handleNavigate = (tab: TabKey, categoryFilter?: AudienceCategory | 'All') => {
    if (categoryFilter !== undefined) {
      setExploreCategory(categoryFilter);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (
    garment: Garment,
    size: GarmentSize,
    startDate: string,
    days: number
  ) => {
    const newItem: BagItem = {
      id: `bag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      garmentId: garment.id,
      size,
      startDate,
      days,
    };
    setBagItems((prev) => [...prev, newItem]);
    setIsBagOpen(true);
  };

  const handleUpdateBagDays = (bagItemId: string, days: number) => {
    setBagItems((prev) =>
      prev.map((item) => (item.id === bagItemId ? { ...item, days } : item))
    );
  };

  const handleRemoveBagItem = (bagItemId: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== bagItemId));
  };

  const handleConfirmCheckout = (details: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }): string => {
    const orderNumber = `WR-${Math.floor(1050 + Math.random() * 8900)}`;
    const newBookings: Booking[] = bagItems
      .map((item): Booking | null => {
        const garment = garments.find((g) => g.id === item.garmentId);
        if (!garment) return null;
        return {
          id: `booking-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          orderNumber,
          garmentId: garment.id,
          garmentName: garment.name,
          garmentImage: garment.imageUrl,
          size: item.size,
          startDate: item.startDate,
          days: item.days,
          dailyRate: garment.pricePerDay,
          careFee: 150,
          totalAmount: garment.pricePerDay * item.days + 150,
          customerName: details.customerName,
          customerPhone: details.customerPhone,
          deliveryAddress: details.deliveryAddress,
          status: 'Confirmed',
          createdAt: new Date().toISOString(),
        };
      })
      .filter((b): b is Booking => b !== null);

    setBookings((prev) => [...newBookings, ...prev]);
    setBagItems([]);
    return orderNumber;
  };

  const handleAddGarment = (newGarment: Omit<Garment, 'id' | 'rentalsCount'>) => {
    const created: Garment = {
      ...newGarment,
      id: `garment-${Date.now()}`,
      rentalsCount: 0,
    };
    setGarments((prev) => [created, ...prev]);
  };

  const handleToggleAvailability = (garmentId: string) => {
    setGarments((prev) =>
      prev.map((item) =>
        item.id === garmentId ? { ...item, available: !item.available } : item
      )
    );
  };

  const handleRemoveGarment = (garmentId: string) => {
    setGarments((prev) => prev.filter((item) => item.id !== garmentId));
  };

  const handleMarkBookingReturned = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Returned' } : b))
    );
  };

  const handleResetDemo = () => {
    const reset = resetWearoraStorage();
    setGarments(reset.garments);
    setBagItems(reset.bag);
    setBookings(reset.bookings);
    setProfile(reset.profile);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E8] text-[#29251F] pb-20 md:pb-0">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        bagCount={bagItems.length}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {activeTab === 'home' && (
          <HomeView
            garments={garments}
            onSelectGarment={setSelectedGarment}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'explore' && (
          <ExploreView
            key={exploreCategory}
            garments={garments}
            initialCategory={exploreCategory}
            onSelectGarment={setSelectedGarment}
          />
        )}
        {activeTab === 'list' && (
          <ListClothesView
            ownerName={profile.name}
            onAddGarment={handleAddGarment}
            onNavigate={(tab) => handleNavigate(tab)}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileView
            garments={garments}
            bookings={bookings}
            profile={profile}
            onToggleAvailability={handleToggleAvailability}
            onRemoveGarment={handleRemoveGarment}
            onMarkBookingReturned={handleMarkBookingReturned}
            onSaveProfile={setProfile}
            onResetDemo={handleResetDemo}
            onNavigate={(tab) => handleNavigate(tab)}
          />
        )}
      </main>

      <footer className="border-t border-[#29251F]/10 bg-[#EFE8DC]/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-[#29251F]">WEARORA</p>
            <p className="text-xs text-[#8E6C3E] mt-0.5">rent. wear. return.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5E564B]">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-[#29251F] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('explore')}
              className="hover:text-[#29251F] cursor-pointer"
            >
              Explore Clothes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('list')}
              className="hover:text-[#29251F] cursor-pointer"
            >
              List Your Clothes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('profile')}
              className="hover:text-[#29251F] cursor-pointer"
            >
              My Account
            </button>
          </div>
        </div>
      </footer>

      <GarmentDetailModal
        key={selectedGarment?.id || 'none'}
        garment={selectedGarment}
        onClose={() => setSelectedGarment(null)}
        onAddToBag={handleAddToBag}
      />

      {isBagOpen && (
        <RentalBagDrawer
          isOpen={isBagOpen}
          onClose={() => setIsBagOpen(false)}
          bagItems={bagItems}
          garments={garments}
          profile={profile}
          onUpdateDays={handleUpdateBagDays}
          onRemoveItem={handleRemoveBagItem}
          onConfirmCheckout={handleConfirmCheckout}
        />
      )}
    </div>
  );
}
