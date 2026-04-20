
import { PackageCategory, TravelPackage, Destination } from './types';

export const FEATURED_PACKAGES: TravelPackage[] = [
  {
    id: 'singapore-special',
    title: 'Singapore Special',
    location: 'Singapore',
    price: 84900,
    duration: '6 Days / 5 Nights',
    rating: 4.9,
    image: '/images/Singapore.webp',
    category: PackageCategory.LUXURY,
    tags: ['Universal Studios', 'Night Safari', 'City Tour'],
    inclusions: ['Return Flight Tickets', 'Airport transfers (Private)', '4 Nights Accommodation', 'Daily breakfast', 'Singapore Night Safari', 'Half Day City Tour + Gardens by the Bay', 'Sentosa Island (PVT) + Cable Car', 'Universal Studio', 'Singapore Tourist Visa'],
    itinerarySummary: 'Experience the best of Singapore with Universal Studios and Sentosa.',
    detailedItinerary: [
      { day: 1, title: 'Arrival & Night Safari', activities: ['Arrival at Singapore Airport', 'Private Transfer to Hotel', 'Evening Night Safari Experience'] }
    ]
  },
  {
    id: 'kl-getaway',
    title: 'Kuala Lumpur Getaway',
    location: 'Kuala Lumpur, Malaysia',
    price: 55900,
    duration: '5 Days / 4 Nights',
    rating: 4.7,
    image: '/images/Kuala Lumpur.webp',
    category: PackageCategory.COUPLE,
    tags: ['Genting Tour', 'Batu Caves', 'Sunway Lagoon'],
    inclusions: ['Return Flight Tickets', 'Airport transfers (Private)', '4 Nights Accommodation', 'Daily breakfast', 'Half Day City Tour + KL tower Tour', 'Full day Genting tour + Batu cave visit', 'One-Way Cable Car Ride', 'Full Day Sunway Lagoon Tour'],
    itinerarySummary: 'A perfect blend of city life and theme park adventure.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in KL', activities: ['Arrival at KLIA', 'Private Transfer to Hotel', 'Evening at Leisure'] }
    ]
  },
  {
    id: 'bali-adventure',
    title: 'Bali Adventure',
    location: 'Bali, Indonesia',
    price: 69900,
    duration: '6 Days / 5 Nights',
    rating: 4.8,
    image: '/images/bali.webp',
    category: PackageCategory.HONEYMOON,
    tags: ['Nusa Penida', 'ATV Ride', 'Ubud'],
    inclusions: ['Return Flight Tickets', '03 Nights Kuta (4★)', '02 Night Ubud (5★)', 'Daily Buffet Breakfast', 'Water Sports (Parasailing, Jetsky)', 'Full day Nusa Penida tour', 'ATV Ride and Safari', 'Kintamani Active volcano day Tour'],
    itinerarySummary: 'Explore the tropical paradise of Bali from Kuta to Ubud.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Bali', activities: ['Arrival at Denpasar', 'Transfer to Kuta Hotel', 'Beachfront Dinner'] }
    ]
  },
  {
    id: 'srilanka-explore',
    title: 'Srilanka Getaway',
    location: 'Srilanka',
    price: 69000,
    duration: '5 Days / 4 Nights',
    rating: 4.6,
    image: '/images/Sri lanka .webp',
    category: PackageCategory.GROUP,
    tags: ['Colombo', 'Kandy', 'Bentota'],
    inclusions: ['International Flight Tickets', '05 Nights in 4 Star Hotel', 'Daily Buffet Breakfast', 'Airport Transfers', '2 Night in Colombo, 01 Night in Kandy, 02 Night Bentota', 'Colombo City Tour', 'Kandy City Tour', 'Bentota: Madhu River Ride, Turtle Hatchery'],
    itinerarySummary: 'A cultural and scenic journey through the pearl of the Indian Ocean.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Colombo', activities: ['Arrival at BIA', 'Transfer to Hotel', 'Colombo City Tour'] }
    ]
  },
  {
    id: 'turkey-grand',
    title: 'Turkey Grand Tour',
    location: 'Istanbul - Antalya - Cappadocia',
    price: 160000,
    duration: '7 Days / 6 Nights',
    rating: 4.9,
    image: '/images/Turkey 1.webp',
    category: PackageCategory.LUXURY,
    tags: ['Cave Hotels', 'Bosphorus Cruise', 'City Tour'],
    inclusions: ['Return Flight Tickets', '06 Nights in 4 Star Hotel', '2 Nights Istanbul', '2 Nights Cappadocia Cave Hotels', '2 Nights Antalya (4★)', 'Bosphorus Cruise with Dinner', 'Istanbul Ottoman Relics Tour', 'Cappadocia Red Tour', 'Antalya City Tour – Boat trip', 'Domestic Flights between cities', 'Turkey Tourist Visa with Insurance'],
    itinerarySummary: 'Experience the magic of Turkey from Istanbul to Cappadocia.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Istanbul', activities: ['Arrival at IST', 'Transfer to Hotel', 'Evening Bosphorus Cruise'] }
    ]
  },
  {
    id: 'beauty-of-europe',
    title: 'Beauty Of Europe',
    location: 'France, Belgium, Netherland, Germany, Switzerland, Austria, Italy',
    price: 185000,
    duration: '9 Days / 8 Nights',
    rating: 4.8,
    image: '/images/Europe.webp',
    category: PackageCategory.GROUP,
    tags: ['Multi-Country', 'All Meals', 'Top Hotels'],
    inclusions: ['Hotels – Top 04 Star', 'Meals – All Meals Included', 'Sightseeing – All Tours included', 'Driver Tips – Included'],
    itinerarySummary: 'A grand tour of Europe covering the most iconic landmarks.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Paris', activities: ['Arrival at CDG', 'Transfer to Hotel', 'Evening at Leisure'] }
    ]
  },
  {
    id: 'japan-cherry-blossom',
    title: 'JAPAN Cherry Blossom Exclusive',
    location: 'Tokyo & Osaka, Japan',
    price: 198500,
    duration: '7 Days / 6 Nights',
    rating: 4.9,
    image: '/images/japan.webp',
    category: PackageCategory.OFFBEAT,
    tags: ['Cherry Blossom', 'Mt. Fuji', 'Kyoto'],
    inclusions: ['3* Hotel Stay for 06 Nts', 'Daily Breakfast', 'Visit Kawazu Cherry Blossom Festival', 'Full day Cherry Blossom Tour', 'Mt. Fuji with Two Lakes & Hot Springs', 'Kyoto & Nara Deer Sighting Tour', 'Full Day Tour with Arashiyama', 'Flight & Visa Including'],
    itinerarySummary: 'Witness the breathtaking beauty of Japan during the Sakura season.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Tokyo', activities: ['Arrival at Tokyo Airport', 'Private Transfer to Hotel'] }
    ]
  },
  {
    id: 'fascinating-europe',
    title: 'Fascinating Europe',
    location: 'Paris & Zurich in Rome',
    price: 208000,
    duration: '8 Days / 7 Nights',
    rating: 4.8,
    image: '/images/Europe.webp',
    category: PackageCategory.LUXURY,
    tags: ['Disneyland', 'Eiffel Tower', 'Jungfraujoch'],
    inclusions: ['Full day Disneyland Paris', 'Eiffel Tower visit — 3rd Level access', 'Versailles Palace visit', 'Geneva city tour & Jet d’Eau fountain', 'Mt. Titlis & Jungfraujoch', 'Rhine Falls with boat ride', 'Lindt Chocolate Factory visit', 'Top 4★ hotels', 'Indian / Jain / Veg / Non-Veg meals'],
    itinerarySummary: 'A luxurious journey through the heart of Europe.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Paris', activities: ['Arrival at CDG', 'Transfer to Hotel', 'Evening City Tour'] }
    ]
  },
  {
    id: 'kashmir-getaway',
    title: 'KASHMIR GETAWAY PACKAGE',
    location: 'Srinagar, Gulmarg, Pahalgam India ',
    price: 13250,
    duration: '4 Days / 3 Nights',
    rating: 4.9,
    image: '/images/kashmir.webp',
    category: PackageCategory.COUPLE,
    tags: ['Shikara Ride', 'Gondola', 'Paradise'],
    inclusions: ['Srinagar Local Sightseeing', 'Gulmarg Day Trip (Gondola Phase 1 Included)', 'Pahalgam Day Trip', 'Shikara Ride on Dal Lake', '4★ Hotel Accommodation', 'Daily Breakfast & Dinner Included', 'All Tours & Transfers on Private Basis'],
    itinerarySummary: 'Experience the paradise on earth with this perfect getaway.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Srinagar', activities: ['Airport Pick-up', 'Hotel Check-in', 'Evening Shikara Ride'] }
    ]
  },
  {
    id: 'kathmandu-explore',
    title: 'EXPLORE KATHMANDU PACKAGE',
    location: 'Kathmandu, Nepal',
    price: 29500,
    duration: '4 Days / 3 Nights',
    rating: 4.7,
    image: '/images/kat.webp',
    category: PackageCategory.GROUP,
    tags: ['Temples', 'Nagarkot', 'Scenic Views'],
    inclusions: ['3 Nights Accommodation in Kathmandu', 'Daily Breakfast Included', 'Round Trip Flights Included', 'Kathmandu Full-Day City Tour', 'Nagarkot & Bhaktapur Visit', 'Chandragiri Day Excursion', 'Private Airport Transfers'],
    itinerarySummary: 'Discover the culture, temples, and scenic views of Nepal.',
    detailedItinerary: [
      { day: 1, title: 'Arrival in Kathmandu', activities: ['Airport Pick-up', 'Hotel Transfer', 'Kathmandu full-day sightseeing'] }
    ]
  }
];

export const DESTINATIONS_DATA: Destination[] = [
  { id: 'd1', name: 'Singapore', image: '/images/Singapore.webp', packageCount: 5, startingPrice: 84900, type: 'International' },
  { id: 'd2', name: 'Bali', image: '/images/bali.webp', packageCount: 12, startingPrice: 69900, type: 'International' },
  { id: 'd3', name: 'Vietnam', image: '/images/vietnam1.webp', packageCount: 15, startingPrice: 38000, type: 'International' },
  { id: 'd4', name: 'Turkey', image: '/images/Turkey 1.webp', packageCount: 8, startingPrice: 160000, type: 'International' },
  { id: 'd5', name: 'Japan', image: '/images/japan.webp', packageCount: 6, startingPrice: 198500, type: 'International' },
  { id: 'd6', name: 'Europe', image: '/images/Europe.webp', packageCount: 20, startingPrice: 185000, type: 'International' },
  { id: 'd7', name: 'Kashmir', image: '/images/kashmir.webp', packageCount: 10, startingPrice: 13250, type: 'Domestic' },
  { id: 'd8', name: 'Nepal', image: '/images/nepal.webp', packageCount: 7, startingPrice: 29500, type: 'International' },
  { id: 'd9', name: 'Dubai', image: '/images/dubai.webp', packageCount: 15, startingPrice: 45000, type: 'International' },
  { id: 'd10', name: 'Thailand', image: '/images/Thailand.webp', packageCount: 18, startingPrice: 35000, type: 'International' },
  { id: 'd11', name: 'Srilanka', image: '/images/Sri lanka .webp', packageCount: 9, startingPrice: 69000, type: 'International' },
  { id: 'd12', name: 'Baku', image: '/images/Baku.webp', packageCount: 4, startingPrice: 42000, type: 'International' },
  { id: 'd13', name: 'Almaty', image: '/images/Almaty.webp', packageCount: 3, startingPrice: 38000, type: 'International' },
  { id: 'd14', name: 'Bhutan', image: '/images/Bhutan.webp', packageCount: 5, startingPrice: 45000, type: 'International' },
  { id: 'd15', name: 'Maldives', image: '/images/Maldives.webp', packageCount: 12, startingPrice: 85000, type: 'International' },
  { id: 'd16', name: 'Kerala', image: '/images/kerala.webp', packageCount: 14, startingPrice: 15000, type: 'Domestic' },
  { id: 'd17', name: 'Andaman', image: '/images/anadamn.webp', packageCount: 8, startingPrice: 22000, type: 'Domestic' },
  { id: 'd18', name: 'Ayodhya', image: '/images/Ayodhya.webp', packageCount: 5, startingPrice: 8000, type: 'Domestic' },
  { id: 'd19', name: 'Hongkong Macau', image: '/images/hong kong and macu .webp', packageCount: 4, startingPrice: 65000, type: 'International' },
  { id: 'd20', name: 'UK', image: '/images/Uk.webp', packageCount: 6, startingPrice: 120000, type: 'International' },
  { id: 'd21', name: 'Mauritius', image: '/images/Mauritius.webp', packageCount: 5, startingPrice: 75000, type: 'International' },
  { id: 'd22', name: 'Gangtok Darjeeling', image: '/images/gangtok.webp', packageCount: 8, startingPrice: 18000, type: 'Domestic' },
  { id: 'd23', name: 'Ooty Coorg', image: '/images/ooty .webp', packageCount: 6, startingPrice: 12000, type: 'Domestic' },
  { id: 'd24', name: 'Madhurai Rameshwaram', image: '/images/Madurai .webp', packageCount: 5, startingPrice: 15000, type: 'Domestic' },
  { id: 'd25', name: 'Somnath Dwarika', image: '/images/Somnath.webp', packageCount: 4, startingPrice: 14000, type: 'Domestic' },
  { id: 'd26', name: 'Kedaranath', image: '/images/kedarnath .webp', packageCount: 3, startingPrice: 16000, type: 'Domestic' },
  { id: 'd27', name: 'Char Dham', image: '/images/char dham .webp', packageCount: 2, startingPrice: 25000, type: 'Domestic' },
  { id: 'd28', name: 'Jagannath Puri', image: '/images/jagannath puri.webp', packageCount: 4, startingPrice: 10000, type: 'Domestic' },
  { id: 'd29', name: 'Ujjain Mahakal', image: '/images/Uk.webp', packageCount: 3, startingPrice: 9000, type: 'Domestic' },
  { id: 'd30', name: 'Varanasi', image: '/images/varanasi.webp', packageCount: 5, startingPrice: 8500, type: 'Domestic' },
];

export const DESTINATIONS = DESTINATIONS_DATA.map(d => d.name);

export const CATEGORY_IMAGES: Record<string, string> = {
  [PackageCategory.HONEYMOON]: '',
  [PackageCategory.LUXURY]: '',
  [PackageCategory.GROUP]: '',
  [PackageCategory.OFFBEAT]: '',
  [PackageCategory.CORPORATE]: '',
  [PackageCategory.COUPLE]: '',
};
