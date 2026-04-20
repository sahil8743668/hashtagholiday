
export enum PackageCategory {
  HONEYMOON = 'Honeymoon',
  LUXURY = 'Luxury',
  GROUP = 'Group Tours',
  OFFBEAT = 'Offbeat',
  CORPORATE = 'Corporate',
  COUPLE = 'Couple Getaway'
}

export const CategoryColors: Record<PackageCategory, { bg: string, text: string, border: string }> = {
  [PackageCategory.HONEYMOON]: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100' },
  [PackageCategory.LUXURY]: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100' },
  [PackageCategory.GROUP]: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
  [PackageCategory.OFFBEAT]: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
  [PackageCategory.CORPORATE]: { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-100' },
  [PackageCategory.COUPLE]: { bg: 'bg-violet-50', text: 'text-violet-600', border: 'border-violet-100' },
};

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  category: PackageCategory;
  tags: string[];
  inclusions: string[];
  itinerarySummary: string;
  fullDescription?: string;
  detailedItinerary?: ItineraryDay[];
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  packageCount: number;
  startingPrice: number;
  type: 'Domestic' | 'International';
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  savedTrips: string[];
}

export interface AIItineraryResponse {
  destination: string;
  duration: number;
  theme: string;
  days: {
    day: number;
    title: string;
    activities: {
      time: string;
      activity: string;
      description: string;
    }[];
    localTips: string[];
  }[];
  estimatedTotalCost: string;
}
