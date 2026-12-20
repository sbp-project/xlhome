"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";
import { slugify } from "@/lib/slug";
import { uploadToMedia } from "@/lib/upload";
import { revalidatePaths } from "@/lib/revalidate";
import type { Article } from "@/lib/types";

type Props = { id?: string };

type FormState = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_url: string;
  meta_title: string;
  meta_description: string;
  is_published: boolean;
};

const empty: FormState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  thumbnail_url: "",
  meta_title: "",
  meta_description: "",
  is_published: false,
};

const inputCls =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0070BA] focus:ring-1 focus:ring-[#0070BA]";

export default function ArticleForm({ id }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(empty);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || !supabaseConfigured) {
      setLoading(false);
      return;
    }
    (async () => {
      const supabase = createSupabaseBrowser();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) {
        setError(error.message);
      } else if (data) {
        const a = data as Article;
        setForm({
          title: a.title,
          slug: a.slug,
          excerpt: a.excerpt ?? "",
          content: a.content ?? "",
          thumbnail_url: a.thumbnail_url ?? "",
          meta_title: a.meta_title ?? "",
          meta_description: a.meta_description ?? "",
          is_published: a.is_published,
        });
        setPublishedAt(a.published_at);
      }
      setLoading(false);
    })();
  }, [id]);

  const update = useCallback(
    (key: keyof FormState, value: string | boolean) => {
      setForm((prev) => ({ ...prev, [key]: value }) as FormState);
    },
    [],
  );

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadToMedia(file, "artikel");
      update("thumbnail_url", url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured) {
      setError("Supabase belum dikonfigurasi, data tidak dapat disimpan.");
      return;
    }
    setSaving(true);
    setError(null);

    const supabase = createSupabaseBrowser();
    const payload = {
      title: form.title,
      slug: form.slug || slugify(form.title),
      excerpt: form.excerpt || null,
      content: form.content,
      thumbnail_url: form.thumbnail_url || null,
      meta_title: form.meta_title || null,
      meta_description: form.meta_description || null,
      is_published: form.is_published,
      published_at: form.is_published
        ? publishedAt ?? new Date().toISOString()
        : null,
    };

    const { error } = id
      ? await supabase.from("articles").update(payload).eq("id", id)
      : await supabase.from("articles").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    await revalidatePaths(["/", "/artikel", `/artikel/${payload.slug}`, "/sitemap.xml"]);
    router.push("/admin/artikel");
    router.refresh();
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Memuat artikel...</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">
          {id ? "Edit Artikel" : "Tulis Artikel"}
        </h1>
        <button
          type="button"
          onClick={() => router.push("/admin/artikel")}
          className="text-sm text-slate-500 hover:text-[#0070BA]"
        >
          Batal
        </button>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Judul
          </label>
          <input
            required
            value={form.title}
            onChange={(e) => {
              const value = e.target.value;
              setForm((prev) => ({
                ...prev,
                title: value,
                slug: prev.slug && prev.slug !== slugify(prev.title)
                  ? prev.slug
                  : slugify(value),
              }));
            }}
            className={inputCls}
            placeholder="Judul artikel"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Slug (URL)
          </label>
          <input
            value={form.slug}
            onChange={(e) => update("slug", slugify(e.target.value))}
            className={inputCls}
            placeholder="otomatis-dari-judul"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Ringkasan (excerpt)
          </label>
          <textarea
            value={form.excerpt}
            onChange={(e) => update("excerpt", e.target.value)}
            rows={2}
            className={inputCls}
            placeholder="Ringkasan singkat untuk daftar artikel & meta description"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Isi Artikel (mendukung Markdown / HTML)
          </label>
          <textarea
            required
            value={form.content}
            onChange={(e) => update("content", e.target.value)}
            rows={12}
            className={`${inputCls} font-mono`}
            placeholder={"## Sub Judul\n\nTulis isi artikel di sini..."}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Thumbnail
          </label>
          <input
            value={form.thumbnail_url}
            onChange={(e) => update("thumbnail_url", e.target.value)}
            className={inputCls}
            placeholder="https://... (atau unggah file di bawah)"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="mt-2 block text-xs text-slate-500"
          />
          {uploading && (
            <p className="mt-1 text-xs text-slate-400">Mengunggah...</p>
          )}
          {form.thumbnail_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={form.thumbnail_url}
              alt="Pratinjau thumbnail"
              className="mt-3 h-32 w-full rounded-lg border border-slate-200 object-cover"
            />
          )}
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5">
        <p className="text-sm font-semibold text-slate-700">Meta SEO</p>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Meta Title
          </label>
          <input
            value={form.meta_title}
            onChange={(e) => update("meta_title", e.target.value)}
            className={inputCls}
            placeholder="Judul untuk Google (opsional)"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Meta Description
          </label>
          <textarea
            value={form.meta_description}
            onChange={(e) => update("meta_description", e.target.value)}
            rows={2}
            className={inputCls}
            placeholder="Deskripsi untuk Google (opsional)"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => update("is_published", e.target.checked)}
            className="h-4 w-4"
          />
          Terbitkan artikel
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="ml-auto rounded-full bg-[#0070BA] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0054A6] disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Simpan Artikel"}
        </button>
      </div>
    </form>
  );
}
