"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";
import { seedArticles } from "@/lib/seed";
import { formatDateID } from "@/lib/format";
import { revalidatePaths } from "@/lib/revalidate";
import type { Article } from "@/lib/types";

export default function AdminArtikelPage() {
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!supabaseConfigured) {
      setItems(seedArticles);
      setLoading(false);
      return;
    }
    const supabase = createSupabaseBrowser();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });
    setItems((data ?? []) as Article[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function togglePublish(article: Article) {
    if (!supabaseConfigured) return;
    const supabase = createSupabaseBrowser();
    const nextPublished = !article.is_published;
    await supabase
      .from("articles")
      .update({
        is_published: nextPublished,
        published_at: nextPublished
          ? article.published_at ?? new Date().toISOString()
          : null,
      })
      .eq("id", article.id);
    await revalidatePaths([
      "/",
      "/artikel",
      `/artikel/${article.slug}`,
      "/sitemap.xml",
    ]);
    load();
  }

  async function remove(article: Article) {
    if (!supabaseConfigured) return;
    if (!window.confirm(`Hapus artikel "${article.title}"?`)) return;
    const supabase = createSupabaseBrowser();
    await supabase.from("articles").delete().eq("id", article.id);
    await revalidatePaths([
      "/",
      "/artikel",
      `/artikel/${article.slug}`,
      "/sitemap.xml",
    ]);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Kelola Artikel</h1>
        <Link
          href="/admin/artikel/new"
          className="rounded-full bg-[#0070BA] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0054A6]"
        >
          + Tulis Artikel
        </Link>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-slate-500">Memuat...</p>
      ) : items.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white p-4 text-sm text-slate-500 shadow-sm">
          Belum ada artikel.
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((article) => (
                <tr key={article.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">{article.title}</p>
                    <p className="text-xs text-slate-400">/{article.slug}</p>
                    {formatDateID(article.published_at) && (
                      <p className="text-xs text-slate-400">
                        Terbit {formatDateID(article.published_at)}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        article.is_published
                          ? "bg-green-50 text-green-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {article.is_published ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => togglePublish(article)}
                        className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-[#0070BA] hover:text-[#0070BA]"
                      >
                        {article.is_published ? "Jadikan Draft" : "Terbitkan"}
                      </button>
                      <Link
                        href={`/admin/artikel/${article.id}`}
                        className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-[#0070BA] hover:text-[#0070BA]"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(article)}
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
