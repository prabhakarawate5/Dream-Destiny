/**
 * User/session/booking store.
 *
 * Two modes (chosen automatically):
 *  - CLOUD  : VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set -> real accounts + database (Supabase).
 *  - LOCAL  : no keys -> demo mode, everything lives in this browser's localStorage.
 *
 * The UI always reads from an in-memory cache (sync) and writes go through to the active backend.
 */
import { useEffect, useState } from 'react';
import type { PriceBreakdown } from '../data/pricing';
import { supabase, isCloud } from '../lib/supabase';

export { isCloud };

const EVT = 'te-store-change';
const emit = () => window.dispatchEvent(new Event(EVT));

const read = <T,>(key: string, fallback: T): T => {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
};
const write = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full/blocked */ }
};

/** Re-render a component whenever the store changes. */
export function useStoreVersion() {
  const [, set] = useState(0);
  useEffect(() => {
    const h = () => set((v) => v + 1);
    window.addEventListener(EVT, h);
    window.addEventListener('storage', h);
    return () => { window.removeEventListener(EVT, h); window.removeEventListener('storage', h); };
  }, []);
}

// ---------------- Types ----------------
export type Role = 'customer' | 'owner';
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  role: Role;
  createdAt: string;
}
interface LocalUser extends Omit<User, 'id' | 'role'> {
  id: string | number;
  role?: Role;
  password?: string;
  passwordHash?: string;
}

export interface Settings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  newsletter: boolean;
  interests: string[];
}
export const defaultSettings: Settings = { emailNotifications: true, smsNotifications: false, newsletter: true, interests: [] };

export interface StoredBooking {
  id: string;
  confirmationNumber: string;
  kind: 'destination' | 'experience';
  refId: number;
  departureId?: string | null;
  userId?: string | null;
  title: string;
  location: string;
  image: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  traveller: { name: string; email: string; phone: string };
  pricing: PriceBreakdown;
  payment: { method: string; detail: string; transactionId: string; paidAt: string; mode: 'demo' | 'live' };
  status: 'confirmed' | 'cancelled';
  createdAt: string;
  cancelledAt?: string | null;
}

// ---------------- Cache ----------------
const cache = {
  ready: false,
  user: null as User | null,
  bookings: [] as StoredBooking[],
  saved: [] as number[],
  visited: [] as number[],
  settings: { ...defaultSettings } as Settings,
};
const clearCache = () => { cache.user = null; cache.bookings = []; cache.saved = []; cache.visited = []; cache.settings = { ...defaultSettings }; };

export const useAuthReady = () => { useStoreVersion(); return cache.ready; };
export const getCurrentUser = (): User | null => cache.user;
export const isOwner = () => cache.user?.role === 'owner';

const norm = (e: string) => e.trim().toLowerCase();

// ---------------- Password hashing (local mode only) ----------------
export async function hashPassword(pw: string): Promise<string> {
  const data = new TextEncoder().encode('travelexplore::' + pw);
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381; for (const b of data) h = ((h << 5) + h + b) | 0;
  return 'x' + (h >>> 0).toString(16);
}

// ---------------- Mapping helpers ----------------
export function rowToBooking(r: any): StoredBooking {
  return {
    id: r.id, confirmationNumber: r.confirmation_number, kind: r.kind, refId: r.ref_id,
    departureId: r.departure_id, userId: r.user_id, title: r.title, location: r.location, image: r.image || '',
    checkIn: r.check_in, checkOut: r.check_out, guests: r.guests,
    traveller: r.traveller, pricing: r.pricing, payment: r.payment,
    status: r.status, createdAt: r.created_at, cancelledAt: r.cancelled_at,
  };
}
const friendly = (msg: string) => {
  if (/invalid login/i.test(msg)) return 'Incorrect email or password.';
  if (/already registered|already been registered/i.test(msg)) return 'An account with this email already exists.';
  if (/email not confirmed/i.test(msg)) return 'Please confirm your email first (check your inbox), then sign in.';
  if (/password should be at least/i.test(msg)) return 'Password must be at least 6 characters.';
  return msg;
};

// ---------------- Local-mode storage ----------------
export const readAllBookings = () => read<StoredBooking[]>('te_bookings_all', []);
export const writeAllBookings = (b: StoredBooking[]) => { write('te_bookings_all', b); };
const getLocalUsers = () => read<LocalUser[]>('users', []);

/** Demo-only owner account (LOCAL mode). In cloud mode owners are set in the database. */
export const LOCAL_OWNER = { email: 'owner@travelexplore.local', password: 'owner123' };

async function ensureLocalOwner() {
  const users = getLocalUsers();
  if (!users.some((u) => norm(u.email) === LOCAL_OWNER.email)) {
    users.push({
      id: 'owner-local', name: 'Demo Owner', email: LOCAL_OWNER.email, role: 'owner',
      passwordHash: await hashPassword(LOCAL_OWNER.password), createdAt: new Date().toISOString(),
    });
    write('users', users);
  }
}

function loadLocal() {
  const email = read<string | null>('te_session', null);
  const lu = email ? getLocalUsers().find((u) => norm(u.email) === email) : undefined;
  if (!lu) { clearCache(); cache.ready = true; emit(); return; }
  cache.user = { id: String(lu.id), name: lu.name, email: lu.email, phone: lu.phone, city: lu.city, role: lu.role || 'customer', createdAt: lu.createdAt };
  const p = read<{ saved: number[]; visited: number[]; settings: Settings }>(`te_prof_${norm(lu.email)}`, { saved: [], visited: [], settings: defaultSettings });
  cache.saved = p.saved || []; cache.visited = p.visited || []; cache.settings = { ...defaultSettings, ...(p.settings || {}) };
  cache.bookings = readAllBookings().filter((b) => b.userId === cache.user!.id);
  cache.ready = true; emit();
}

// ---------------- Cloud hydrate ----------------
async function hydrateCloud() {
  const sb = supabase!;
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { clearCache(); cache.ready = true; emit(); return; }
  const uid = session.user.id;
  const [{ data: prof }, { data: bks }] = await Promise.all([
    sb.from('profiles').select('*').eq('id', uid).maybeSingle(),
    sb.from('bookings').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
  ]);
  cache.user = {
    id: uid, email: session.user.email || '',
    name: prof?.name || session.user.user_metadata?.name || '',
    phone: prof?.phone || session.user.user_metadata?.phone || '',
    city: prof?.city || '', role: (prof?.role as Role) || 'customer',
    createdAt: prof?.created_at || session.user.created_at,
  };
  cache.saved = prof?.saved || [];
  cache.visited = prof?.visited || [];
  cache.settings = { ...defaultSettings, ...(prof?.settings || {}) };
  cache.bookings = (bks || []).map(rowToBooking);
  cache.ready = true; emit();
}

let inited = false;
export async function initAuth() {
  if (inited) return;
  inited = true;
  if (!isCloud) { await ensureLocalOwner(); loadLocal(); return; }
  try { await hydrateCloud(); } catch (e) { console.error(e); cache.ready = true; emit(); }
  supabase!.auth.onAuthStateChange((evt) => {
    if (evt === 'SIGNED_IN' || evt === 'SIGNED_OUT') setTimeout(() => hydrateCloud().catch(console.error), 0);
  });
}

// ---------------- Auth ----------------
export async function registerUser(u: { name: string; email: string; phone?: string; password: string }): Promise<{ needsConfirmation: boolean }> {
  if (isCloud) {
    const { data, error } = await supabase!.auth.signUp({
      email: norm(u.email), password: u.password, options: { data: { name: u.name, phone: u.phone } },
    });
    if (error) throw new Error(friendly(error.message));
    if (!data.session) return { needsConfirmation: true };
    await hydrateCloud();
    return { needsConfirmation: false };
  }
  const users = getLocalUsers();
  if (users.some((x) => norm(x.email) === norm(u.email))) throw new Error('An account with this email already exists.');
  users.push({
    id: 'u' + Date.now(), name: u.name, email: norm(u.email), phone: u.phone, role: 'customer',
    passwordHash: await hashPassword(u.password), createdAt: new Date().toISOString(),
  });
  write('users', users);
  return { needsConfirmation: false };
}

export async function loginUser(email: string, password: string): Promise<User> {
  if (isCloud) {
    const { error } = await supabase!.auth.signInWithPassword({ email: norm(email), password });
    if (error) throw new Error(friendly(error.message));
    await hydrateCloud();
    return cache.user!;
  }
  const users = getLocalUsers();
  const idx = users.findIndex((x) => norm(x.email) === norm(email));
  if (idx < 0) throw new Error('No account found with this email. Please sign up first.');
  const u = users[idx];
  const hash = await hashPassword(password);
  const ok = u.passwordHash ? u.passwordHash === hash : u.password === password;
  if (!ok) throw new Error('Incorrect password.');
  if (!u.passwordHash) { users[idx] = { ...u, passwordHash: hash, password: undefined }; write('users', users); }
  write('te_session', norm(email));
  loadLocal();
  return cache.user!;
}

export async function logout() {
  clearCache(); emit();
  if (isCloud) { await supabase!.auth.signOut(); }
  else { localStorage.removeItem('te_session'); loadLocal(); }
}

export async function changePassword(current: string, next: string) {
  const u = cache.user; if (!u) throw new Error('Not signed in');
  if (isCloud) {
    const { error: e1 } = await supabase!.auth.signInWithPassword({ email: u.email, password: current });
    if (e1) throw new Error('Current password is incorrect.');
    const { error } = await supabase!.auth.updateUser({ password: next });
    if (error) throw new Error(friendly(error.message));
    return;
  }
  const users = getLocalUsers();
  const idx = users.findIndex((x) => norm(x.email) === norm(u.email));
  const ok = users[idx].passwordHash ? users[idx].passwordHash === (await hashPassword(current)) : users[idx].password === current;
  if (!ok) throw new Error('Current password is incorrect.');
  users[idx] = { ...users[idx], passwordHash: await hashPassword(next), password: undefined };
  write('users', users);
}

export async function deleteAccount() {
  const u = cache.user; if (!u) return;
  if (isCloud) {
    await supabase!.rpc('delete_my_account');
    await logout();
    return;
  }
  localStorage.removeItem(`te_prof_${norm(u.email)}`);
  write('users', getLocalUsers().filter((x) => norm(x.email) !== norm(u.email)));
  await logout();
}

// ---------------- Profile data (saved / visited / settings) ----------------
async function persistProfile(extra: Record<string, unknown> = {}) {
  const u = cache.user; if (!u) return;
  if (isCloud) {
    const { error } = await supabase!.from('profiles').update({
      saved: cache.saved, visited: cache.visited, settings: cache.settings, ...extra,
    }).eq('id', u.id);
    if (error) console.error('Could not save profile', error.message);
  } else {
    write(`te_prof_${norm(u.email)}`, { saved: cache.saved, visited: cache.visited, settings: cache.settings });
  }
}

export function updateUser(patch: Partial<Pick<User, 'name' | 'phone' | 'city'>>) {
  const u = cache.user; if (!u) return;
  cache.user = { ...u, ...patch }; emit();
  if (isCloud) { persistProfile(patch); return; }
  write('users', getLocalUsers().map((x) => (norm(x.email) === norm(u.email) ? { ...x, ...patch } : x)));
}

export const getSaved = () => cache.saved;
export const isSaved = (id: number) => cache.saved.includes(id);
export function toggleSaved(id: number) {
  if (!cache.user) return false;
  cache.saved = cache.saved.includes(id) ? cache.saved.filter((x) => x !== id) : [...cache.saved, id];
  emit(); persistProfile(); return true;
}
export const getVisited = () => cache.visited;
export function toggleVisited(id: number) {
  if (!cache.user) return;
  cache.visited = cache.visited.includes(id) ? cache.visited.filter((x) => x !== id) : [...cache.visited, id];
  emit(); persistProfile();
}
export const getSettings = () => cache.settings;
export function saveSettings(s: Settings) { cache.settings = s; emit(); persistProfile(); }

// ---------------- Bookings (customer) ----------------
export const getBookings = () => cache.bookings;
export const getBooking = (id: string) => cache.bookings.find((b) => b.id === id);

/** Called by dataService after a booking is created. */
export function pushBookingToCache(b: StoredBooking) { cache.bookings = [b, ...cache.bookings]; emit(); }

export async function cancelBooking(id: string) {
  const b = getBooking(id); if (!b) return;
  const cancelledAt = new Date().toISOString();
  if (isCloud) {
    const { error } = await supabase!.rpc('cancel_booking', { p_id: id });
    if (error) throw new Error(error.message);
  } else {
    writeAllBookings(readAllBookings().map((x) => (x.id === id ? { ...x, status: 'cancelled', cancelledAt } : x)));
  }
  cache.bookings = cache.bookings.map((x) => (x.id === id ? { ...x, status: 'cancelled', cancelledAt } : x));
  emit();
}

// ---------------- Checkout draft (survives refresh / sign-in redirect) ----------------
export interface CheckoutDraft {
  kind: 'destination' | 'experience';
  refId: number;
  departureId?: string | null;
  title: string;
  location: string;
  image: string;
  type?: string;
  basePrice: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  traveller: { name: string; email: string; phone: string };
  dealPct?: number;
  dealCode?: string;
  useSeasons?: boolean;
}
export const saveDraft = (d: CheckoutDraft) => sessionStorage.setItem('te_checkout_draft', JSON.stringify(d));
export const getDraft = (): CheckoutDraft | null => {
  try { const v = sessionStorage.getItem('te_checkout_draft'); return v ? JSON.parse(v) : null; } catch { return null; }
};
export const clearDraft = () => sessionStorage.removeItem('te_checkout_draft');
