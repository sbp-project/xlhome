# Spesifikasi & Blueprint Website XL Home Grobogan

Dokumen ini berisi panduan teknis, struktur database Supabase, strategi SEO lokal, serta arsitektur halaman untuk membangun website **XL Home area Kabupaten Grobogan** menggunakan **Next.js** dan **Supabase**.

---

## 1. Profil & Konfigurasi Utama

* **Nama Brand/Halaman:** XL Home Grobogan - WiFi Tanpa Kabel 100 Mbps
* **Status:** Website Resmi Account Executive (AE) Area Kabupaten Grobogan *(perlu dicantumkan di footer agar aman secara branding)*
* **Nama Kontak (AE):** Brian
* **Nomor WhatsApp:** `+62 819-5877-6701` (`6281958776701`)
* **Format Link CTA WA:**
  ```text
  https://wa.me/6281958776701?text=Halo%20Mas%20Brian,%20saya%20mau%20cek%20jaringan%20XL%20Home%20100%20Mbps%20di%20Grobogan.
  ```
* **Desain:** Minimalis, bersih, dominan warna biru XL (`#0054A6` / `#0070BA`), aksen putih & abu-abu terang, *mobile-first* & responsif di semua ukuran layar (HP, tablet, desktop).

---

## 2. Tech Stack

* **Framework Frontend & SSR:** Next.js 14/15 (App Router) — dipilih karena mendukung *Server-Side Rendering* (SSR) & *Static Site Generation* (SSG) yang sangat optimal untuk SEO Google.
* **Styling:** Tailwind CSS (cepat, ringan, dan mudah dibuat responsif).
* **Database & Auth:** Supabase (PostgreSQL, Supabase Auth untuk login admin, Supabase Storage untuk upload gambar banner promo & thumbnail artikel).
* **Deployment:** Vercel (integrasi penuh dengan Next.js, gratis untuk tahap awal).

---

## 3. Strategi SEO Friendly (Lokal Grobogan)

1. **Metadata Dinamis (`generateMetadata`):**
   * Setiap halaman publik (Beranda, Promo, Detail Artikel) harus memiliki `<title>`, `<meta name="description">`, dan Open Graph (`og:title`, `og:image`, `og:description`) yang unik.
2. **Target Kata Kunci Utama:**
   * `pasang wifi grobogan`
   * `wifi tanpa kabel purwodadi`
   * `xl home grobogan`
   * `internet rumah 100 mbps grobogan`
   * Nama kecamatan strategis: *Purwodadi, Gubug, Godong, Wirosari, Toroh, Brati, Geyer, Tegowanu*.
3. **Technical SEO Otomatis di Next.js:**
   * `src/app/sitemap.ts`: Menghasilkan `sitemap.xml` dinamis yang mengambil seluruh slug artikel dari Supabase.
   * `src/app/robots.ts`: Mengizinkan bot Google melakukan *crawling* pada halaman publik dan memblokir `/admin/*`.
   * **Structured Data (JSON-LD):** Tambahkan schema `LocalBusiness` / `Service` di halaman utama agar informasi area layanan Grobogan dan kontak Brian terbaca jelas oleh Google.
4. **Performa & Semantic HTML:**
   * Gunakan komponen `next/image` agar gambar otomatis terkompresi (`webp`) dan cepat dibuka di HP.
   * Gunakan struktur heading yang rapi: satu `<h1>` per halaman, diikuti `<h2>` dan `<h3>`.

---

## 4. Skema Database Supabase (SQL)

Jalankan query berikut di **SQL Editor** Supabase:

```sql
-- 1. Tabel Promo & Paket
CREATE TABLE promos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  price_text TEXT NOT NULL,          -- contoh: "Rp 200.000-an/bulan"
  speed_text TEXT DEFAULT '100 Mbps',
  description TEXT,
  banner_url TEXT,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabel Artikel (Blog untuk SEO)
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,         -- contoh: "cara-pasang-wifi-tanpa-kabel-purwodadi"
  excerpt TEXT,                      -- ringkasan singkat untuk meta description
  content TEXT NOT NULL,             -- isi artikel (Markdown / HTML)
  thumbnail_url TEXT,
  meta_title TEXT,
  meta_description TEXT,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE promos ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Policy Publik: Semua pengunjung boleh membaca promo aktif & artikel terbit
CREATE POLICY "Publik bisa baca promo aktif"
  ON promos FOR SELECT
  USING (is_active = true);

CREATE POLICY "Publik bisa baca artikel terbit"
  ON articles FOR SELECT
  USING (is_published = true);

-- Policy Admin: Hanya user yang login (Supabase Auth) yang bisa CRUD
CREATE POLICY "Admin kelola promos"
  ON promos FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin kelola articles"
  ON articles FOR ALL
  USING (auth.role() = 'authenticated');
```

> **Catatan Storage:** Buat 1 bucket publik bernama `media` di **Supabase Storage** untuk menyimpan gambar promo dan thumbnail artikel.

---

## 5. Struktur Folder & Routing (Next.js App Router)

```text
src/
├── app/
│   ├── layout.tsx               # Navbar minimalis, Footer (disclaimer AE), Floating WA Brian
│   ├── page.tsx                 # Beranda (Hero, Keunggulan, Promo Unggulan, Area Grobogan, Artikel Terbaru)
│   ├── sitemap.ts               # Sitemap dinamis untuk Google Search Console
│   ├── robots.ts                # Aturan crawler bot
│   ├── promo/
│   │   └── page.tsx             # Halaman daftar lengkap promo aktif
│   ├── artikel/
│   │   ├── page.tsx             # Daftar artikel SEO (pagination sederhana)
│   │   └── [slug]/
│   │       └── page.tsx         # Detail artikel + tombol CTA WA Brian di akhir tulisan
│   ├── login/
│   │   └── page.tsx             # Halaman login khusus admin (Email & Password via Supabase Auth)
│   └── admin/
│       ├── layout.tsx           # Proteksi route (cek session Supabase, redirect ke /login jika kosong)
│       ├── page.tsx             # Dashboard ringkas (jumlah artikel & promo aktif)
│       ├── promos/
│       │   └── page.tsx         # CRUD Promo (Tambah, Edit, Aktif/Nonaktif, Hapus)
│       └── articles/
│           ├── page.tsx         # Daftar semua artikel (Draft & Published)
│           └── new/
│               └── page.tsx     # Form tulis artikel (Judul, Auto-Slug, Meta SEO, Isi)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── FloatingWA.tsx           # Tombol mengambang di pojok kanan bawah ke WA Brian
└── lib/
    └── supabase/
        ├── client.ts            # Supabase client untuk Client Components
        └── server.ts            # Supabase client untuk Server Components / SSR
```

---

## 6. Rancangan Konten Beranda (Minimalis & Fokus Konversi)

1. **Hero Section:**
   * Headline (`<h1>`): *WiFi Tanpa Kabel 100 Mbps untuk Warga Kabupaten Grobogan*
   * Subheadline: *Pasang praktis tanpa tarik kabel optik panjang. Cocok untuk rumah, kos, dan tempat usaha di Purwodadi & sekitarnya.*
   * Tombol Utama: **Cek Jaringan Gratis via WhatsApp (Brian)**
2. **Keunggulan (3–4 Kartu Minimalis):**
   * Tanpa Kabel Fiber | Kecepatan 100 Mbps | Instalasi Cepat | Resmi XL Home
3. **Promo Aktif:**
   * Menampilkan data dari tabel `promos` yang ditandai `is_featured = true`.
4. **Area Layanan Kabupaten Grobogan:**
   * Daftar kecamatan yang mudah dibaca & ramah SEO lokal.
5. **Artikel & Info Terbaru:**
   * Menampilkan 3 artikel terbaru dari tabel `articles`.
6. **Footer:**
   * Kontak Brian (`+62 819-5877-6701`), tautan navigasi, dan catatan bahwa halaman dikelola oleh Account Executive resmi area Kabupaten Grobogan.

---

## 7. Checklist Setup Awal

1. **Inisialisasi Project:**
   ```bash
   npx create-next-app@latest xl-home-grobogan --typescript --tailwind --app
   cd xl-home-grobogan
   npm install @supabase/supabase-js @supabase/ssr lucide-react
   ```
2. **Environment Variables (`.env.local`):**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   NEXT_PUBLIC_SITE_URL=https://domain-kamu.com
   NEXT_PUBLIC_WA_NUMBER=6281958776701
   ```
3. **Akun Admin:**
   * Tambahkan email dan password admin secara manual lewat menu **Authentication → Users** di dashboard Supabase (tidak perlu membuat halaman register publik agar aman).
4. **Daftarkan ke Google Search Console:**
   * Setelah deploy ke Vercel dan memasang domain, submit URL `https://domain-kamu.com/sitemap.xml`.