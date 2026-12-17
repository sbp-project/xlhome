import { createClient } from "@supabase/supabase-js";

/**
 * Klien anon Supabase tanpa cookie, khusus untuk MEMBACA data publik
 * (promo & artikel). Tanpa cookie, halaman publik tetap bisa di-cache/ISR
 * dengan aman karena hanya bergantung pada policy RLS "publik".
 */
export function createSupabasePublic() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
