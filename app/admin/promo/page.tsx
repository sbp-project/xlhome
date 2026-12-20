"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";
import { seedPromos } from "@/lib/seed";
import { formatDateID, formatPrice } from "@/lib/format";
import { revalidatePaths } from "@/lib/revalidate";
import type { Promo } from "@/lib/types";

export default function AdminPromoPage() {
  const [items, setItems] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!supabaseConfigured) {
      setItems(seedPromos);
      setLoading(false);
      return;
    }
    const supabase = createSupabaseBrowser();
    const { data } = await supabase
      .from("promos")
      .select("*")
      .order("created_at", { ascending: false });
    setItems((data ?? []) as Promo[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleActive(promo: Promo) {
    if (!supabaseConfigured) return;
    const supabase = createSupabaseBrowser();
    await supabase
      .from("promos")
      .update({ is_active: !promo.is_active })
      .eq("id", promo.id);
    await revalidatePaths([
      "/",
      "/promo",
      `/promo/${promo.slug}`,
      "/sitemap.xml",
    ]);
    load();
  }

  async function remove(promo: Promo) {
    if (!supabaseConfigured) return;
    if (!window.confirm(`Hapus promo "${promo.title}"?`)) return;
    const supabase = createSupabaseBrowser();
    await supabase.from("promos").delete().eq("id", promo.id);
    await revalidatePaths([
      "/",
      "/promo",
      `/promo/${promo.slug}`,
      "/sitemap.xml",
    ]);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Kelola Promo</h1>
        <Link
          href="/admin/promo/new"
          className="rounded-full bg-[#0070BA] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0054A6]"
        >
          + Tambah Promo
        </Link>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-slate-500">Memuat...</p>
      ) : items.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white p-4 text-sm text-slate-500 shadow-sm">
          Belum ada promo.
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Promo</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((promo) => (
                <tr key={promo.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">
                      {promo.title}
                      {promo.is_featured && (
                        <span className="ml-2 rounded-full bg-[#25D366]/10 px-2 py-0.5 text-xs font-semibold text-[#1a9c4a]">
                          Unggulan
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-400">
                      /{promo.slug} · {formatPrice(promo.price_text)}
                    </p>
                    {formatDateID(promo.valid_until) && (
                      <p className="text-xs text-slate-400">
                        Berlaku s/d {formatDateID(promo.valid_until)}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        promo.is_active
                          ? "bg-green-50 text-green-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {promo.is_active ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => toggleActive(promo)}
                        className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-[#0070BA] hover:text-[#0070BA]"
                      >
                        {promo.is_active ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                      <Link
                        href={`/admin/promo/${promo.id}`}
                        className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-[#0070BA] hover:text-[#0070BA]"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(promo)}
                        className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-red-300 hover:text-red-600"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
