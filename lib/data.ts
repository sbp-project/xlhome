import type { Article, Promo } from "./types";
import { seedArticles, seedPromos } from "./seed";
import { createSupabasePublic, isSupabaseConfigured } from "./supabase/server";

/**
 * Lapisan akses data publik.
 * - Jika Supabase dikonfigurasi -> baca dari database.
 * - Jika belum -> pakai data seed agar aplikasi tetap bisa dijalankan lokal.
 */

export async function getPromos(): Promise<Promo[]> {
  if (!isSupabaseConfigured()) return seedPromos.filter((p) => p.is_active);
  const supabase = createSupabasePublic();
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Promo[];
}

export async function getFeaturedPromos(limit = 3): Promise<Promo[]> {
  const promos = await getPromos();
  const featured = promos.filter((p) => p.is_featured);
  return (featured.length ? featured : promos).slice(0, limit);
}

export async function getPromoBySlug(slug: string): Promise<Promo | null> {
  if (!isSupabaseConfigured())
    return (
      seedPromos.find((p) => p.slug === slug && p.is_active) ?? null
    );
  const supabase = createSupabasePublic();
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error || !data) return null;
  return data as Promo;
}

export async function getArticles(): Promise<Article[]> {
  if (!isSupabaseConfigured())
    return seedArticles.filter((a) => a.is_published);
  const supabase = createSupabasePublic();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return data as Article[];
}

export async function getLatestArticles(limit = 3): Promise<Article[]> {
  const articles = await getArticles();
  return articles.slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSupabaseConfigured())
    return (
      seedArticles.find((a) => a.slug === slug && a.is_published) ?? null
    );
  const supabase = createSupabasePublic();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error || !data) return null;
  return data as Article;
}
