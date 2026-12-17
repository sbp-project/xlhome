"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";
import { seedArticles, seedPromos } from "@/lib/seed";

type Counts = {
  articles: number;
  published: number;
  promos: number;
  activePromos: number;
};

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState<Counts>({
    articles: 0,
    published: 0,
    promos: 0,
    activePromos: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabaseConfigured) {
      setCounts({
        articles: seedArticles.length,
        published: seedArticles.filter((a) => a.is_published).length,
        promos: seedPromos.length,
        activePromos: seedPromos.filter((p) => p.is_active).length,
      });
      setLoading(false);
      return;
    }

    (async () => {
      const supabase = createSupabaseBrowser();
      const [{ data: articles }, { data: promos }] = await Promise.all([
        supabase.from("articles").select("is_published"),
        supabase.from("promos").select("is_active"),
      ]);
      const articleRows = (articles ?? []) as { is_published: boolean }[];
      const promoRows = (promos ?? []) as { is_active: boolean }[];
      setCounts({
        articles: articleRows.length,
        published: articleRows.filter((a) => a.is_published).length,
        promos: promoRows.length,
        activePromos: promoRows.filter((p) => p.is_active).length,
      });
      setLoading(false);
    })();
  }, []);

  const cards = [
    { label: "Total Artikel", value: counts.articles, href: "/admin/artikel" },
    { label: "Artikel Terbit", value: counts.published, href: "/admin/artikel" },
    { label: "Total Promo", value: counts.promos, href: "/admin/promo" },
    { label: "Promo Aktif", value: counts.activePromos, href: "/admin/promo" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Ringkasan konten website XL Home Grobogan.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold text-[#0054A6]">
              {loading ? "—" : card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin/artikel/new"
          className="rounded-full bg-[#0070BA] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0054A6]"
        >
          + Tulis Artikel
        </Link>
        <Link
          href="/admin/promo/new"
          className="rounded-full border border-[#0070BA] px-5 py-2.5 text-sm font-semibold text-[#0070BA] transition hover:bg-[#0070BA] hover:text-white"
        >
          + Tambah Promo
        </Link>
      </div>
    </div>
  );
}
