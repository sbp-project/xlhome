import { createBrowserClient } from "@supabase/ssr";

/**
 * Klien Supabase untuk Client Components (panel admin).
 * Sesi login disimpan di cookie sehingga ikut terbaca oleh proxy.ts.
 */
export function createSupabaseBrowser() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
