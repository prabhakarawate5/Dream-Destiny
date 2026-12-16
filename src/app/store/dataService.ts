/**
 * Data service: departures (slots + seats), booking creation, owner tools and photos.
 * Works against Supabase (cloud) or localStorage (demo) – same functions either way.
 */
import { supabase, isCloud } from '../lib/supabase';
import { destinations } from '../data/destinations';
import { addDays, parseMaxGuests } from '../data/pricing';
import type { PriceBreakdown } from '../data/pricing';
import {
  CheckoutDraft, StoredBooking, getCurrentUser, pushBookingToCache, readAllBookings, writeAllBookings, rowToBooking,
} from './userStore';

const read = <T,>(k: string, f: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch { return f; } };
const write = (k: string, v: unknown) => {
  try { localStorage.setItem(k, JSON.stringify(v)); }
  catch { throw new Error('Browser storage is full. Connect Supabase (see SETUP.md) to store photos online.'); }
};
const uid = (p: string) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// ======================= Departures (slots) =======================
export interface Departure {
  id: string;
  destinationId: number;
  startDate: string;
  capacity: number;
  booked: number;
  status: 'open' | 'closed';
  note?: string;
}
export const seatsLeft = (d: Departure) => Math.max(0, d.capacity - d.booked);
export type SlotState = 'past' | 'closed' | 'full' | 'filling' | 'open';
export function slotState(d: Departure): SlotState {
  if (d.startDate < todayISO()) return 'past';
  if (d.status === 'closed') return 'closed';
  const left = seatsLeft(d);
  if (left === 0) return 'full';
  if (left <= Math.max(2, Math.ceil(d.capacity * 0.25))) return 'filling';
  return 'open';
}

interface LocalDep { id: string; destinationId: number; startDate: string; capacity: number; status: 'open' | 'closed'; note?: string }
const defaultSlotsFor = (destinationId: number, weeks = 16): LocalDep[] => {
  const dest = destinations.find((d) => d.id === destinationId);
  const cap = dest ? parseMaxGuests(dest.groupSize) : 12;
  const start = addDays(todayISO(), 7);
  return Array.from({ length: weeks }, (_, i) => ({
    id: uid('DEP-'), destinationId, startDate: addDays(start, i * 7), capacity: cap, status: 'open' as const,
  }));
};
function localDepartures(): LocalDep[] {
  let deps = read<LocalDep[] | null>('te_departures', null);
  if (!deps) { deps = destinations.flatMap((d) => defaultSlotsFor(d.id)); write('te_departures', deps); }
  return deps;
}
const bookedMap = (): Record<string, number> => {
  const m: Record<string, number> = {};
  readAllBookings().forEach((b) => { if (b.status === 'confirmed' && b.departureId) m[b.departureId] = (m[b.departureId] || 0) + b.guests; });
  return m;
};

export async function listDepartures(destinationId?: number): Promise<Departure[]> {
  if (isCloud) {
    const { data, error } = await supabase!.rpc('departure_availability', { p_destination: destinationId ?? null });
    if (error) throw new Error(error.message);
    return (data || []).map((r: any) => ({
      id: r.id, destinationId: r.destination_id, startDate: r.start_date, capacity: r.capacity,
      booked: Number(r.booked), status: r.status, note: r.note || undefined,
    })).sort((a: Departure, b: Departure) => a.startDate.localeCompare(b.startDate));
  }
  const booked = bookedMap();
  return localDepartures()
    .filter((d) => destinationId == null || d.destinationId === destinationId)
    .map((d) => ({ ...d, booked: booked[d.id] || 0 }))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export async function addDeparture(destinationId: number, startDate: string, capacity: number) {
  if (isCloud) {
    const { error } = await supabase!.from('departures').insert({ destination_id: destinationId, start_date: startDate, capacity });
    if (error) throw new Error(/duplicate/i.test(error.message) ? 'A slot already exists on that date.' : error.message);
    return;
  }
  const deps = localDepartures();
  if (deps.some((d) => d.destinationId === destinationId && d.startDate === startDate)) throw new Error('A slot already exists on that date.');
  write('te_departures', [...deps, { id: uid('DEP-'), destinationId, startDate, capacity, status: 'open' }]);
}

export async function generateDefaultDepartures(destinationIds: number[], weeks = 16) {
  for (const id of destinationIds) {
    const existing = new Set((await listDepartures(id)).map((d) => d.startDate));
    const fresh = defaultSlotsFor(id, weeks).filter((s) => !existing.has(s.startDate));
    if (!fresh.length) continue;
    if (isCloud) {
      const { error } = await supabase!.from('departures').upsert(
        fresh.map((s) => ({ destination_id: s.destinationId, start_date: s.startDate, capacity: s.capacity })),
        { onConflict: 'destination_id,start_date', ignoreDuplicates: true });
      if (error) throw new Error(error.message);
    } else {
      write('te_departures', [...localDepartures(), ...fresh]);
    }
  }
}

export async function updateDeparture(id: string, patch: { capacity?: number; status?: 'open' | 'closed'; note?: string }) {
  if (isCloud) {
    const { error } = await supabase!.from('departures').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  write('te_departures', localDepartures().map((d) => (d.id === id ? { ...d, ...patch } : d)));
}

export async function deleteDeparture(id: string) {
  if (isCloud) {
    const { error } = await supabase!.from('departures').delete().eq('id', id);
    if (error) throw new Error(/foreign key|violates/i.test(error.message) ? 'This slot has bookings – close it instead of deleting.' : error.message);
    return;
  }
  if (bookedMap()[id]) throw new Error('This slot has bookings – close it instead of deleting.');
  write('te_departures', localDepartures().filter((d) => d.id !== id));
}

// ======================= Bookings =======================
const confNo = () => 'CONF-' + Math.random().toString(36).slice(2, 10).toUpperCase();

export async function createBookingRecord(
  draft: CheckoutDraft, pricing: PriceBreakdown,
  payment: StoredBooking['payment'],
): Promise<StoredBooking> {
  const user = getCurrentUser();
  if (!user) throw new Error('Please sign in to complete your booking.');
  const conf = confNo();

  if (isCloud) {
    const { data, error } = await supabase!.rpc('create_booking', {
      p_kind: draft.kind, p_ref_id: draft.refId, p_departure: draft.departureId || null,
      p_check_in: draft.checkIn, p_check_out: draft.checkOut, p_guests: draft.guests,
      p_title: draft.title, p_location: draft.location, p_image: draft.image,
      p_traveller: draft.traveller, p_pricing: pricing, p_payment: payment, p_conf: conf,
    });
    if (error) throw new Error(error.message);
    const b = rowToBooking(data);
    pushBookingToCache(b);
    return b;
  }

  if (draft.departureId) {
    const dep = (await listDepartures(draft.refId)).find((d) => d.id === draft.departureId);
    if (!dep || dep.status === 'closed') throw new Error('Sorry, this departure is no longer available.');
    if (seatsLeft(dep) < draft.guests) throw new Error(`Only ${seatsLeft(dep)} seat(s) left on this departure.`);
  }
  const b: StoredBooking = {
    id: uid('BK'), confirmationNumber: conf, kind: draft.kind, refId: draft.refId, departureId: draft.departureId || null,
    userId: user.id, title: draft.title, location: draft.location, image: draft.image,
    checkIn: draft.checkIn, checkOut: draft.checkOut, guests: draft.guests, traveller: draft.traveller,
    pricing, payment, status: 'confirmed', createdAt: new Date().toISOString(),
  };
  writeAllBookings([b, ...readAllBookings()]);
  pushBookingToCache(b);
  return b;
}

// ---- Owner: all bookings ----
export async function listAllBookings(): Promise<StoredBooking[]> {
  if (isCloud) {
    const { data, error } = await supabase!.from('bookings').select('*').order('created_at', { ascending: false }).limit(2000);
    if (error) throw new Error(error.message);
    return (data || []).map(rowToBooking);
  }
  return readAllBookings();
}
export async function ownerSetBookingStatus(id: string, status: 'confirmed' | 'cancelled') {
  const cancelledAt = status === 'cancelled' ? new Date().toISOString() : null;
  if (isCloud) {
    const { error } = await supabase!.from('bookings').update({ status, cancelled_at: cancelledAt }).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  writeAllBookings(readAllBookings().map((b) => (b.id === id ? { ...b, status, cancelledAt } : b)));
}

// ======================= Photos =======================
export interface GalleryImage { id: string; destinationId: number; url: string; caption?: string; path?: string }
const BUCKET = 'destination-photos';

export async function listImages(destinationId?: number): Promise<GalleryImage[]> {
  if (isCloud) {
    let q = supabase!.from('gallery_images').select('*').order('sort_order').order('created_at');
    if (destinationId != null) q = q.eq('destination_id', destinationId);
    const { data, error } = await q;
    if (error) { console.warn(error.message); return []; }
    return (data || []).map((r: any) => ({ id: r.id, destinationId: r.destination_id, url: r.url, caption: r.caption || undefined, path: r.path || undefined }));
  }
  return read<GalleryImage[]>('te_images', []).filter((i) => destinationId == null || i.destinationId === destinationId);
}

export async function addImageUrl(destinationId: number, url: string, caption?: string) {
  if (!/^https?:\/\//i.test(url)) throw new Error('Please paste a full image link starting with https://');
  if (isCloud) {
    const { error } = await supabase!.from('gallery_images').insert({ destination_id: destinationId, url, caption });
    if (error) throw new Error(error.message);
    return;
  }
  write('te_images', [...read<GalleryImage[]>('te_images', []), { id: uid('IMG-'), destinationId, url, caption }]);
}

function compress(file: File, maxW: number, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => { URL.revokeObjectURL(src); b ? resolve(b) : reject(new Error('Could not process image')); }, 'image/jpeg', quality);
    };
    img.onerror = () => { URL.revokeObjectURL(src); reject(new Error(`"${file.name}" is not a valid image.`)); };
    img.src = src;
  });
}
const blobToDataURL = (b: Blob) => new Promise<string>((res) => { const r = new FileReader(); r.onload = () => res(r.result as string); r.readAsDataURL(b); });

export async function addImageFile(destinationId: number, file: File) {
  if (!file.type.startsWith('image/')) throw new Error(`"${file.name}" is not an image.`);
  if (isCloud) {
    const blob = await compress(file, 1800, 0.85);
    const path = `${destinationId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error: upErr } = await supabase!.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
    if (upErr) throw new Error(upErr.message);
    const { data } = supabase!.storage.from(BUCKET).getPublicUrl(path);
    const { error } = await supabase!.from('gallery_images').insert({ destination_id: destinationId, url: data.publicUrl, path });
    if (error) throw new Error(error.message);
    return;
  }
  const blob = await compress(file, 1000, 0.7);
  const url = await blobToDataURL(blob);
  write('te_images', [...read<GalleryImage[]>('te_images', []), { id: uid('IMG-'), destinationId, url }]);
}

export async function deleteImage(img: GalleryImage) {
  if (isCloud) {
    if (img.path) await supabase!.storage.from(BUCKET).remove([img.path]);
    const { error } = await supabase!.from('gallery_images').delete().eq('id', img.id);
    if (error) throw new Error(error.message);
    return;
  }
  write('te_images', read<GalleryImage[]>('te_images', []).filter((i) => i.id !== img.id));
}
