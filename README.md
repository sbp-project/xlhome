# XL Home Grobogan — Website Resmi Account Executive

Website pemasaran local SEO untuk layanan **XL Home (WiFi rumah tanpa kabel, hingga 100 Mbps)**
di Kabupaten Grobogan. Dibangun dengan **Next.js 16 (App Router) + Tailwind CSS + Supabase**.

- **Area layanan:** Kabupaten Grobogan (Purwodadi, Gubug, Godong, Wirosari, Toroh, Brati, Geyer, Tegowanu, dll.)
- **Kontak/CTA:** WhatsApp AE **Brian** — `+62 819-5877-6701`
- Halaman ini dikelola oleh Account Executive resmi area Grobogan (bukan situs korporat pusat).

---

## 1. Fitur Utama

**Halaman publik (SEO-friendly, SSR/ISR):**
- `/` — Beranda: hero, keunggulan, promo terbaru, area layanan, cara pasang & syarat, FAQ, CTA WhatsApp.
- `/promo` & `/promo/[slug]` — Daftar & detail promo aktif.
- `/artikel` & `/artikel/[slug]` — Daftar & detail artikel/edukasi SEO lokal.

**Panel admin (terproteksi login):**
- `/admin/login` — Login Supabase Auth (email & password).
- `/admin` — Dashboard ringkasan.
- `/admin/artikel` — CRUD artikel (judul, slug otomatis, ringkasan, isi Markdown/HTML, thumbnail, status draft/terbit, meta SEO).
- `/admin/promo` — CRUD promo (judul, slug, harga, kecepatan, masa berlaku, banner, aktif/nonaktif, unggulan).

**Optimasi SEO:**
- `generateMetadata` dinamis (title, description, Open Graph, canonical) di setiap halaman.
- `app/sitemap.ts` (sitemap dinamis) & `app/robots.ts` (blokir `/admin`).
- Structured Data JSON-LD: `LocalBusiness` (beranda), `Service` (promo), `Article` (artikel).
- Optimasi gambar dengan `next/image` + `alt`.

---

## 2. Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage (bucket `media`) |
| Render Markdown | `marked` |
| Deploy | Vercel |

---

## 3. Menjalankan Secara Lokal

**Prasyarat:** Node.js 20+ dan npm.

```bash
# 1. Masuk ke folder project
cd xlhome

# 2. Install dependensi
npm install

# 3. Salin file environment
cp .env.example .env.local
# lalu isi nilainya (lihat langkah 4). Boleh dikosongkan dulu untuk mencoba
# tampilan dengan data contoh (seed).

# 4. Jalankan server pengembangan
npm run dev
```

Buka http://localhost:3000.

> **Mode demo:** jika `NEXT_PUBLIC_SUPABASE_URL` / `ANON_KEY` belum diisi, situs tetap
> berjalan memakai data contoh (`lib/seed.ts`) dan panel admin ditampilkan read-only.
> Setelah kredensial diisi, seluruh data otomatis dibaca/ditulis ke Supabase.

Perintah lain:

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
npm run lint    # cek lint
```

---

## 4. Setup Supabase

1. **Buat project** baru di [supabase.com](https://supabase.com), lalu buka **Project Settings → API**.
2. Isi `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   NEXT_PUBLIC_SITE_URL=https://domain-kamu.com
   NEXT_PUBLIC_WA_NUMBER=6281958776701
   ```

3. **Buat skema database:** buka **SQL Editor**, jalankan seluruh isi file
   [`supabase_schema.sql`](./supabase_schema.sql). File ini membuat:
   - tabel `promos` dan `articles`,
   - Row Level Security (RLS) + policy (publik hanya baca data aktif/terbit, admin
     yang login bisa CRUD),
   - bucket storage publik `media` beserta policy-nya.

4. **Buat akun admin:** buka **Authentication → Users → Add user**, isi email & password
   admin secara manual (tidak ada halaman register publik agar aman).

5. Login ke panel admin di `/admin/login` menggunakan email & password tersebut.

---

## 5. Struktur Folder

```text
app/
├── layout.tsx                  # Root layout (html/body, metadata global)
├── sitemap.ts                  # Sitemap dinamis
├── robots.ts                   # Aturan crawler
├── (public)/                   # Route group halaman publik
│   ├── layout.tsx              # Navbar, Footer, Floating WA
│   ├── page.tsx                # Beranda
│   ├── promo/…                 # Daftar & detail promo
│   └── artikel/…               # Daftar & detail artikel
└── admin/                      # Panel admin
    ├── layout.tsx              # Shell admin (+ peringatan demo)
    ├── login/page.tsx
    ├── page.tsx                # Dashboard
    ├── artikel/…               # List, new, edit
    └── promo/…                 # List, new, edit
components/                     # Navbar, Footer, FloatingWA, CtaWhatsApp, JsonLd, admin/*
lib/
├── data.ts                     # Akses data publik (Supabase / seed)
├── site.ts                     # Konfigurasi brand, area, WA
├── supabase/{client,server}.ts # Klien Supabase
├── upload.ts                   # Upload gambar ke bucket media
├── slug.ts, format.ts, env.ts, types.ts, seed.ts
proxy.ts                        # Proteksi route /admin (pengganti middleware)
supabase_schema.sql             # Skema DB + RLS + storage
```

---

## 6. Deploy ke Vercel

1. Push project ke repository Git.
2. Import ke [Vercel](https://vercel.com), framework terdeteksi otomatis (Next.js).
3. Tambahkan Environment Variables yang sama seperti `.env.local`
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WA_NUMBER`).
4. Deploy, lalu daftarkan `https://domain-kamu.com/sitemap.xml` di
   **Google Search Console**.

---

## 7. Catatan

- Proteksi `/admin/**` dilakukan di [`proxy.ts`](./proxy.ts) (konvensi Next.js 16,
  pengganti `middleware.ts`) dan diperkuat dengan RLS di Supabase.
- Data publik dibaca memakai klien anon tanpa cookie agar halaman bisa di-cache/ISR
  (`export const revalidate = 300`).
# xlhome
# xlhome
