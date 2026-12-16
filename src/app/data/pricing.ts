/**
 * Central pricing engine – the ONLY place where trip prices are calculated.
 * Every page (cards, detail, checkout, receipt, deals) uses these functions,
 * so the price a customer sees is always the price they pay.
 *
 * Owner: edit the constants below to change policies.
 */
import { destinations } from './destinations';

export const GST_RATE = 0.05; // GST on tour packages (change if your accountant says otherwise)
export const GROUP_DISCOUNTS = [
  { minGuests: 6, pct: 10 },
  { minGuests: 3, pct: 5 },
];

export type Season = 'Peak season' | 'Regular season' | 'Off-season' | 'Festive peak';

export interface PriceBreakdown {
  basePerPerson: number;       // standard package price (regular season)
  season: Season;
  seasonPct: number;           // +15 / 0 / -10
  seasonPerPerson: number;     // base adjusted for travel dates
  guests: number;
  subtotal: number;
  groupDiscountPct: number;
  groupDiscount: number;
  dealPct: number;
  dealDiscount: number;
  taxable: number;
  gstRate: number;
  gst: number;
  total: number;               // final amount the customer pays – no hidden fees
  perPersonAllIn: number;      // total / guests
}

export const parsePrice = (s: string | number) =>
  typeof s === 'number' ? s : parseInt(String(s).replace(/[^\d]/g, ''), 10) || 0;

export const formatINR = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const getBasePrice = (destinationId: number) =>
  parsePrice(destinations.find((d) => d.id === destinationId)?.price || 0);

export const parseDays = (duration: string) => parseInt(duration, 10) || 1;
export const parseMaxGuests = (groupSize: string) => {
  const m = String(groupSize).match(/(\d+)\s*$/);
  return m ? parseInt(m[1], 10) : 20;
};

// Month-based season table (1 = Jan ... 12 = Dec)
const SEASONS: Record<string, { peak: number[]; off: number[] }> = {
  Beach: { peak: [11, 12, 1, 2], off: [6, 7, 8, 9] },
  Mountain: { peak: [4, 5, 6, 9, 10], off: [11, 12, 1, 2] },
  City: { peak: [10, 11, 12, 1, 2, 3], off: [4, 5, 6] },
  Adventure: { peak: [3, 4, 5, 10, 11], off: [6, 7, 8, 9] },
  Cruise: { peak: [10, 11, 12, 1, 2, 3], off: [6, 7, 8, 9] },
};

export function getSeason(type: string, dateISO?: string): { season: Season; pct: number } {
  if (!dateISO) return { season: 'Regular season', pct: 0 };
  const d = new Date(dateISO + 'T00:00:00');
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if ((m === 12 && day >= 20) || (m === 1 && day <= 3)) return { season: 'Festive peak', pct: 20 };
  const s = SEASONS[type];
  if (!s) return { season: 'Regular season', pct: 0 };
  if (s.peak.includes(m)) return { season: 'Peak season', pct: 15 };
  if (s.off.includes(m)) return { season: 'Off-season', pct: -10 };
  return { season: 'Regular season', pct: 0 };
}

export function getGroupDiscountPct(guests: number) {
  return GROUP_DISCOUNTS.find((g) => guests >= g.minGuests)?.pct || 0;
}

export function calculatePrice(opts: {
  basePrice: number;
  type?: string;
  checkIn?: string;
  guests: number;
  dealPct?: number;
  useSeasons?: boolean;
}): PriceBreakdown {
  const { basePrice, type = '', checkIn, guests, dealPct = 0, useSeasons = true } = opts;
  const { season, pct } = useSeasons ? getSeason(type, checkIn) : { season: 'Regular season' as Season, pct: 0 };
  const seasonPerPerson = Math.round((basePrice * (1 + pct / 100)) / 10) * 10;
  const subtotal = seasonPerPerson * guests;
  const groupDiscountPct = getGroupDiscountPct(guests);
  const groupDiscount = Math.round((subtotal * groupDiscountPct) / 100);
  const dealDiscount = Math.round(((subtotal - groupDiscount) * dealPct) / 100);
  const taxable = subtotal - groupDiscount - dealDiscount;
  const gst = Math.round(taxable * GST_RATE);
  const total = taxable + gst;
  return {
    basePerPerson: basePrice,
    season,
    seasonPct: pct,
    seasonPerPerson,
    guests,
    subtotal,
    groupDiscountPct,
    groupDiscount,
    dealPct,
    dealDiscount,
    taxable,
    gstRate: GST_RATE,
    gst,
    total,
    perPersonAllIn: Math.round(total / Math.max(1, guests)),
  };
}

export const addDays = (iso: string, days: number) => {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const da = String(d.getDate()).padStart(2, '0');
  return `${y}-${mo}-${da}`;
};

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
