"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";
import { slugify } from "@/lib/slug";
import { uploadToMedia } from "@/lib/upload";
import { revalidatePaths } from "@/lib/revalidate";
import { formatIDR } from "@/lib/format";
import type { Promo } from "@/lib/types";

type Props = { id?: string };

type FormState = {
  title: string;
  slug: string;
  subtitle: string;
  price_text: string;
  speed_text: string;
  description: string;
  banner_url: string;
  valid_until: string;
  is_active: boolean;
  is_featured: boolean;
};

const empty: FormState = {
  title: "",
  slug: "",
  subtitle: "",
  price_text: "",
  speed_text: "Up To 100 Mbps",
  description: "",
  banner_url: "",
  valid_until: "",
  is_active: true,
  is_featured: false,
};

const inputCls =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#0070BA] focus:ring-1 focus:ring-[#0070BA]";

export default function PromoForm({ id }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(empty);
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
        .from("promos")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) {
        setError(error.message);
      } else if (data) {
        const p = data as Promo;
        setForm({
          title: p.title,
          slug: p.slug,
          subtitle: p.subtitle ?? "",
          price_text: p.price_text,
          speed_text: p.speed_text ?? "",
          description: p.description ?? "",
          banner_url: p.banner_url ?? "",
          valid_until: p.valid_until ? p.valid_until.slice(0, 10) : "",
          is_active: p.is_active,
          is_featured: p.is_featured,
        });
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
      const url = await uploadToMedia(file, "promo");
      update("banner_url", url);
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
      subtitle: form.subtitle || null,
      price_text: form.price_text,
      speed_text: form.speed_text || null,
      description: form.description || null,
      banner_url: form.banner_url || null,
      valid_until: form.valid_until || null,
      is_active: form.is_active,
      is_featured: form.is_featured,
    };

    const { error } = id
      ? await supabase.from("promos").update(payload).eq("id", id)
      : await supabase.from("promos").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    await revalidatePaths(["/", "/promo", `/promo/${payload.slug}`, "/sitemap.xml"]);
    router.push("/admin/promo");
    router.refresh();
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Memuat promo...</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">
          {id ? "Edit Promo" : "Tambah Promo"}
        </h1>
        <button
          type="button"
          onClick={() => router.push("/admin/promo")}
          className="text-sm text-slate-500 hover:text-[#0070BA]"
        >
          Batal
        </button>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Judul Promo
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
            placeholder="Paket Hemat 100 Mbps"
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
            placeholder="paket-hemat-100-mbps"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Subjudul
          </label>
          <input
            value={form.subtitle}
            onChange={(e) => update("subtitle", e.target.value)}
            className={inputCls}
            placeholder="Promo pasang baru area Purwodadi"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Harga (format Rupiah otomatis)
          </label>
          <input
            required
            value={form.price_text}
            onChange={(e) => update("price_text", e.target.value)}
            onBlur={(e) => {
              const raw = e.target.value.trim();
              // Bila hanya berisi angka, otomatis diformat ke Rupiah (mis. 200000 -> Rp 200.000)
              if (raw && /\d/.test(raw) && !/[a-zA-Z]/.test(raw)) {
                update("price_text", formatIDR(raw));
              }
            }}
            className={inputCls}
            placeholder="200000 atau Rp 200.000/bulan"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Kecepatan
          </label>
          <input
            value={form.speed_text}
            onChange={(e) => update("speed_text", e.target.value)}
            className={inputCls}
            placeholder="Up To 100 Mbps"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Berlaku sampai
          </label>
          <input
            type="date"
            value={form.valid_until}
            onChange={(e) => update("valid_until", e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Banner
          </label>
          <input
            value={form.banner_url}
            onChange={(e) => update("banner_url", e.target.value)}
            className={inputCls}
            placeholder="https://..."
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
          {form.banner_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={form.banner_url}
              alt="Pratinjau banner promo"
              className="mt-3 h-28 w-full rounded-lg border border-slate-200 object-cover"
            />
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Deskripsi
          </label>
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            rows={4}
            className={inputCls}
            placeholder="Detail promo, benefit, dan syarat ketentuan"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => update("is_active", e.target.checked)}
            className="h-4 w-4"
          />
          Aktif
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.is_featured}
            onChange={(e) => update("is_featured", e.target.checked)}
            className="h-4 w-4"
          />
          Jadikan unggulan (tampil di beranda)
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="ml-auto rounded-full bg-[#0070BA] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0054A6] disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Simpan Promo"}
        </button>
      </div>
    </form>
  );
}
