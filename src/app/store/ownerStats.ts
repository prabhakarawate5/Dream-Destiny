import { Departure, seatsLeft, slotState, todayISO } from './dataService';
import type { StoredBooking } from './userStore';
import { parsePrice } from '../data/pricing';

export interface DestSummary {
  upcoming: Departure[];       // sellable or sold-out future slots (not closed)
  next?: Departure;
  seatsTotal: number;
  seatsBooked: number;
  seatsLeft: number;
  full: number;
  filling: number;
  closed: number;
  bookings: number;
  revenue: number;
  fillPct: number;
}

export function summarize(destinationId: number, deps: Departure[], bookings: StoredBooking[]): DestSummary {
  const today = todayISO();
  const mine = deps.filter((d) => d.destinationId === destinationId && d.startDate >= today);
  const upcoming = mine.filter((d) => d.status === 'open');
  const seatsTotal = upcoming.reduce((s, d) => s + d.capacity, 0);
  const seatsBooked = upcoming.reduce((s, d) => s + d.booked, 0);
  const bk = bookings.filter((b) => b.kind === 'destination' && b.refId === destinationId && b.status === 'confirmed');
  return {
    upcoming,
    next: upcoming.find((d) => seatsLeft(d) > 0) || upcoming[0],
    seatsTotal, seatsBooked, seatsLeft: seatsTotal - seatsBooked,
    full: upcoming.filter((d) => slotState(d) === 'full').length,
    filling: upcoming.filter((d) => slotState(d) === 'filling').length,
    closed: mine.length - upcoming.length,
    bookings: bk.length,
    revenue: bk.reduce((s, b) => s + b.pricing.total, 0),
    fillPct: seatsTotal ? Math.round((seatsBooked / seatsTotal) * 100) : 0,
  };
}
export { parsePrice };
