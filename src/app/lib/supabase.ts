import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Settings come from public/config.js (editable after deploy) or from .env at build time
const cfg = ((globalThis as any).__TE_CONFIG__ || {}) as { SUPABASE_URL?: string; SUPABASE_ANON_KEY?: string };
const url = (cfg.SUPABASE_URL || (import.meta.env.VITE_SUPABASE_URL as string | undefined) || '').trim();
const key = (cfg.SUPABASE_ANON_KEY || (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '').trim();

/** true when VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set (see .env.example) */
export const isCloud = Boolean(url && key);

export const supabase: SupabaseClient | null = isCloud ? createClient(url!, key!) : null;
