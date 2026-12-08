import { Garment, Booking, BagItem, UserProfile } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_wearora_editorial_1796734733915.jpg';

export const STUDIO_PRESET_IMAGES = [
  {
    label: 'Champagne Satin Dress',
    url: '/src/assets/images/outfit_party_dress_1796734734652.jpg',
  },
  {
    label: 'Ivory Zari Ethnic Ensemble',
    url: '/src/assets/images/outfit_ethnic_wear_1796734735020.jpg',
  },
  {
    label: 'Espresso Tailored Suit',
    url: '/src/assets/images/outfit_formal_suit_1796734735190.jpg',
  },
  {
    label: 'Emerald Wedding Couture',
    url: '/src/assets/images/outfit_wedding_collection_1796734734388.jpg',
  },
  {
    label: 'Kids Festive Linen Set',
    url: '/src/assets/images/outfit_kids_festive_1796734735873.jpg',
  },
];

export const INITIAL_GARMENTS: Garment[] = [
  {
    id: 'garment-party-dress',
    name: 'Elegant Party Dress',
    pricePerDay: 299,
    category: 'Women',
    occasion: 'Party Wear',
    sizes: ['XS', 'S', 'M', 'L'],
    imageUrl: '/src/assets/images/outfit_party_dress_1796734734652.jpg',
    description:
      'Champagne-bronze bias-cut satin gown with soft cowl neckline and fluid side drape. Ideal for cocktail evenings and reception nights.',
    fabric: 'Mulberry Silk Satin',
    ownerName: 'WEARORA Atelier',
    available: true,
    featured: true,
    rentalsCount: 14,
  },
  {
    id: 'garment-ethnic-wear',
    name: 'Designer Ethnic Wear',
    pricePerDay: 499,
    category: 'Women',
    occasion: 'Traditional Wear',
    sizes: ['S', 'M', 'L'],
    imageUrl: '/src/assets/images/outfit_ethnic_wear_1796734735020.jpg',
    description:
      'Hand-embroidered ivory raw silk lehenga paired with antique gold zari work and an airy organza dupatta.',
    fabric: 'Raw Silk & Organza',
    ownerName: 'WEARORA Atelier',
    available: true,
    featured: true,
    rentalsCount: 19,
  },
  {
    id: 'garment-formal-suit',
    name: 'Premium Formal Suit',
    pricePerDay: 399,
    category: 'Men',
    occasion: 'Formal Wear',
    sizes: ['M', 'L', 'XL'],
    imageUrl: '/src/assets/images/outfit_formal_suit_1796734735190.jpg',
    description:
      'Two-piece dark espresso worsted wool suit tailored with structured shoulders, horn buttons, and crisp poplin shirt pairing.',
    fabric: 'Super 120s Italian Wool',
    ownerName: 'WEARORA Atelier',
    available: true,
    featured: true,
    rentalsCount: 11,
  },
  {
    id: 'garment-wedding-sherwani',
    name: 'Regal Emerald Sherwani',
    pricePerDay: 599,
    category: 'Men',
    occasion: 'Wedding Collection',
    sizes: ['M', 'L', 'XL'],
    imageUrl: '/src/assets/images/outfit_wedding_collection_1796734734388.jpg',
    description:
      'Deep emerald silk jacket detailed with antique gold zardozi embroidery along the mandarin collar and cuffs, complete with matching stole.',
    fabric: 'Tussar Silk & Zardozi',
    ownerName: 'WEARORA Atelier',
    available: true,
    featured: false,
    rentalsCount: 8,
  },
  {
    id: 'garment-kids-festive',
    name: 'Festive Organic Linen Set',
    pricePerDay: 199,
    category: 'Kids',
    occasion: 'Traditional Wear',
    sizes: ['XS', 'S', 'M'],
    imageUrl: '/src/assets/images/outfit_kids_festive_1796734735873.jpg',
    description:
      'Soft ivory organic cotton pleated dress paired with a botanical hand-embroidered jacket crafted for family celebrations.',
    fabric: 'Organic Cotton & Linen',
    ownerName: 'WEARORA Atelier',
    available: true,
    featured: false,
    rentalsCount: 9,
  },
  {
    id: 'garment-atelier-trio',
    name: 'Linen Tailored Blazer Set',
    pricePerDay: 349,
    category: 'Women',
    occasion: 'Party Wear',
    sizes: ['S', 'M', 'L'],
    imageUrl: HERO_IMAGE,
    description:
      'Relaxed sand-toned European linen blazer styled for gallery openings, daytime receptions, and destination celebrations.',
    fabric: 'Belgian Flax Linen',
    ownerName: 'Ananya Deshmukh',
    isUserListed: true,
    available: true,
    featured: false,
    rentalsCount: 5,
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'booking-seed-1',
    orderNumber: 'WR-1042',
    garmentId: 'garment-ethnic-wear',
    garmentName: 'Designer Ethnic Wear',
    garmentImage: '/src/assets/images/outfit_ethnic_wear_1796734735020.jpg',
    size: 'M',
    startDate: '2026-12-14',
    days: 3,
    dailyRate: 499,
    careFee: 150,
    totalAmount: 1647,
    customerName: 'Aarav Kulkarni',
    customerPhone: '+91 98204 51290',
    deliveryAddress: '402 Gulmohar Crest, Bandra West, Mumbai 400050',
    status: 'Confirmed',
    createdAt: '2026-12-06T10:15:00Z',
  },
];

export const INITIAL_PROFILE: UserProfile = {
  name: 'Aarav Kulkarni',
  email: 'aarav.kulkarni@wearora.in',
  phone: '+91 98204 51290',
  city: 'Mumbai',
  address: '402 Gulmohar Crest, Bandra West, Mumbai 400050',
};

const KEYS = {
  GARMENTS: 'wearora_garments_v1',
  BAG: 'wearora_bag_v1',
  BOOKINGS: 'wearora_bookings_v1',
  PROFILE: 'wearora_profile_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadGarments(): Garment[] {
  return safeRead<Garment[]>(KEYS.GARMENTS, INITIAL_GARMENTS);
}

export function saveGarments(garments: Garment[]): void {
  safeWrite(KEYS.GARMENTS, garments);
}

export function loadBag(): BagItem[] {
  return safeRead<BagItem[]>(KEYS.BAG, []);
}

export function saveBag(bag: BagItem[]): void {
  safeWrite(KEYS.BAG, bag);
}

export function loadBookings(): Booking[] {
  return safeRead<Booking[]>(KEYS.BOOKINGS, INITIAL_BOOKINGS);
}

export function saveBookings(bookings: Booking[]): void {
  safeWrite(KEYS.BOOKINGS, bookings);
}

export function loadProfile(): UserProfile {
  return safeRead<UserProfile>(KEYS.PROFILE, INITIAL_PROFILE);
}

export function saveProfile(profile: UserProfile): void {
  safeWrite(KEYS.PROFILE, profile);
}

export function resetWearoraStorage(): {
  garments: Garment[];
  bag: BagItem[];
  bookings: Booking[];
  profile: UserProfile;
} {
  saveGarments(INITIAL_GARMENTS);
  saveBag([]);
  saveBookings(INITIAL_BOOKINGS);
  saveProfile(INITIAL_PROFILE);
  return {
    garments: INITIAL_GARMENTS,
    bag: [],
    bookings: INITIAL_BOOKINGS,
    profile: INITIAL_PROFILE,
  };
}
