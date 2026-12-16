// Mock places dataset mirroring apps/api/prisma/seed.ts so the Eats tab
// works in local mode and swaps cleanly for GET /api/places in Week 2.

export type PlaceCategory = 'food' | 'study' | 'hangout' | 'campus' | 'essentials';

export interface PlaceHour {
  dayOfWeek: number; // 0 = Sunday ... 6 = Saturday
  openTime: string; // "HH:MM" 24h
  closeTime: string; // "HH:MM" 24h
  crossesMidnight: boolean;
}

export interface PlaceItem {
  id: string;
  name: string;
  priceInr: number;
  category: string;
  isVeg: boolean;
  isPopular: boolean;
}

export interface Place {
  slug: string;
  name: string;
  description: string;
  category: PlaceCategory;
  zone: string;
  latitude: number;
  longitude: number;
  address: string;
  avgCostForTwo: number;
  isLateNight: boolean;
  hours: PlaceHour[];
  items: PlaceItem[];
}

export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const mockPlaces: Place[] = [
  {
    slug: 'iiita-central-library-night-room',
    name: 'IIITA Central Library (Night Reading Room)',
    description:
      'Quiet air-conditioned study hall with power outlets open past midnight during exams.',
    category: 'study',
    zone: 'IIITA Campus',
    latitude: 25.4294,
    longitude: 81.7706,
    address: 'Central Library Block, IIIT Allahabad, Devghat, Jhalwa',
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [1, 2, 3, 4, 5].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '08:00',
      closeTime: '02:00',
      crossesMidnight: true,
    })),
    items: [],
  },
  {
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description:
      'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    latitude: 25.4312,
    longitude: 81.7689,
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    avgCostForTwo: 140,
    isLateNight: true,
    hours: [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '18:00',
      closeTime: '03:30',
      crossesMidnight: true,
    })),
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    latitude: 25.4328,
    longitude: 81.7731,
    address: 'Jhalwa Chauraha, Prayagraj',
    avgCostForTwo: 60,
    isLateNight: false,
    hours: [1, 6].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '06:30',
      closeTime: '22:00',
      crossesMidnight: false,
    })),
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
    ],
  },
  {
    slug: 'saraswati-gate-medical-store',
    name: 'Saraswati Gate Medical & Essentials',
    description: 'Late-evening pharmacy and daily essentials shop near the campus gate.',
    category: 'essentials',
    zone: 'Jhalwa',
    latitude: 25.4318,
    longitude: 81.7722,
    address: 'Saraswati Gate Road, Jhalwa',
    avgCostForTwo: 100,
    isLateNight: true,
    hours: [0, 1, 3, 5].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '08:00',
      closeTime: '01:00',
      crossesMidnight: true,
    })),
    items: [
      {
        id: 'seed-item-med-ors',
        name: 'Electral ORS Pack',
        priceInr: 22,
        category: 'pharmacy',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-med-aid',
        name: 'Bandage & Antiseptic Kit',
        priceInr: 65,
        category: 'pharmacy',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'muktaangan-open-air-theatre',
    name: 'Muktaangan Open Air Theatre',
    description:
      'Heart of IIITA cultural nights, Effervescence events, and late-evening jam sessions.',
    category: 'hangout',
    zone: 'IIITA Campus',
    latitude: 25.4299,
    longitude: 81.7701,
    address: 'Central Plaza, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [{ dayOfWeek: 6, openTime: '00:00', closeTime: '23:59', crossesMidnight: false }],
    items: [],
  },
  {
    slug: 'admin-lecture-hall-complex',
    name: 'Lecture Hall Complex (CC-1 / CC-2)',
    description: 'Main academic labs, coding contest venues, and daytime classrooms.',
    category: 'campus',
    zone: 'IIITA Campus',
    latitude: 25.4288,
    longitude: 81.7712,
    address: 'Academic Block, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: false,
    hours: [{ dayOfWeek: 1, openTime: '08:00', closeTime: '21:00', crossesMidnight: false }],
    items: [],
  },
  {
    slug: 'iiita-health-centre',
    name: 'IIITA Health Centre & Ambulance Bay',
    description: '24/7 campus medical clinic and emergency ambulance dispatch point.',
    category: 'essentials',
    zone: 'IIITA Campus',
    latitude: 25.4304,
    longitude: 81.7695,
    address: 'Health Centre Building, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [{ dayOfWeek: 0, openTime: '00:00', closeTime: '23:59', crossesMidnight: false }],
    items: [],
  },
];

export function priceRange(place: Place): string {
  if (place.items.length === 0 || place.avgCostForTwo === 0) return 'Free';
  const prices = place.items.map((i) => i.priceInr);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return `Rs. ${min} - Rs. ${max}`;
}

export function isOpenNow(place: Place, now = new Date()): boolean {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  return place.hours.some((h) => {
    if (h.dayOfWeek !== day && !(h.crossesMidnight && h.dayOfWeek === (day + 6) % 7)) {
      return false;
    }
    const [oh = 0, om = 0] = h.openTime.split(':').map(Number);
    const [ch = 0, cm = 0] = h.closeTime.split(':').map(Number);
    const open = oh * 60 + om;
    const close = ch * 60 + cm;
    if (h.crossesMidnight) {
      return h.dayOfWeek === day ? mins >= open : mins <= close;
    }
    return h.dayOfWeek === day && mins >= open && mins <= close;
  });
}
