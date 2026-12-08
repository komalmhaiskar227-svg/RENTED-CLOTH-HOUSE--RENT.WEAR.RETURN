export type TabKey = 'home' | 'explore' | 'list' | 'profile';

export type AudienceCategory = 'Women' | 'Men' | 'Kids';

export type OccasionType = 'Wedding Collection' | 'Party Wear' | 'Traditional Wear' | 'Formal Wear';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface Garment {
  id: string;
  name: string;
  pricePerDay: number;
  category: AudienceCategory;
  occasion: OccasionType;
  sizes: GarmentSize[];
  imageUrl: string;
  description: string;
  fabric: string;
  ownerName: string;
  isUserListed?: boolean;
  available: boolean;
  featured?: boolean;
  rentalsCount: number;
}

export interface BagItem {
  id: string;
  garmentId: string;
  size: GarmentSize;
  startDate: string;
  days: number;
}

export interface Booking {
  id: string;
  orderNumber: string;
  garmentId: string;
  garmentName: string;
  garmentImage: string;
  size: GarmentSize;
  startDate: string;
  days: number;
  dailyRate: number;
  careFee: number;
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  status: 'Confirmed' | 'Active Rental' | 'Returned';
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
}
