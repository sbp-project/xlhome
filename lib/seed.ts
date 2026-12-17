import type { Article, Promo } from "./types";

/**
 * Data contoh (seed) yang dipakai ketika Supabase belum dikonfigurasi.
 * Begitu kredensial Supabase diisi di .env.local, aplikasi otomatis
 * membaca dari database dan mengabaikan data di bawah ini.
 */

export const seedPromos: Promo[] = [
  {
    id: "seed-promo-1",
    title: "Paket Hemat Up To 1 Gbps",
    slug: "paket-hemat-100-mbps",
    subtitle: "Promo pasang baru area Purwodadi & sekitarnya",
    price_text: "Rp 200.000-an/bulan",
    speed_text: "Up To 1 Gbps",
    description:
      "Internet rumah tanpa kabel optik. Gratis biaya pasang untuk pendaftaran bulan ini. Cocok untuk streaming, WFH, dan sekolah online.",
    banner_url: null,
    valid_until: null,
    is_active: true,
    is_featured: true,
    created_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-promo-2",
    title: "Paket Premium Up To 1 Gbps",
    slug: "paket-premium-100-mbps",
    subtitle: "Kecepatan stabil untuk usaha & CCTV",
    price_text: "Rp 240.000/bulan",
    speed_text: "Up To 1 Gbps",
    description:
      "Paket dengan prioritas instalasi dan dukungan untuk kebutuhan usaha, kos, serta pemasangan CCTV online.",
    banner_url: null,
    valid_until: null,
    is_active: true,
    is_featured: false,
    created_at: "2026-01-02T00:00:00.000Z",
  },
];

export const seedArticles: Article[] = [
  {
    id: "seed-artikel-1",
    title: "Cara Pasang WiFi Tanpa Kabel XL Home di Purwodadi",
    slug: "cara-pasang-wifi-tanpa-kabel-purwodadi",
    excerpt:
      "Panduan lengkap alur pemasangan XL Home hingga 1 Gbps tanpa kabel optik untuk warga Purwodadi, Grobogan.",
    content: `## Apa itu XL Home?

XL Home adalah layanan internet rumah dari XL yang hadir tanpa perlu menarik kabel optik panjang ke dalam rumah. Cukup cek jangkauan, lalu tim akan melakukan instalasi perangkat.

## Alur Pemasangan

1. Hubungi AE untuk **cek jangkauan gratis**.
2. Tim memverifikasi ketersediaan jaringan di lokasi Anda.
3. Jadwal instalasi disepakati bersama.
4. Perangkat dipasang dan internet siap digunakan.

## Syarat Pendaftaran

- Fotokopi KTP/KK
- Lokasi berada dalam area jangkauan
- Stok perangkat tersedia

Untuk warga **Purwodadi, Gubug, Godong, dan Wirosari**, silakan hubungi Brian untuk cek jangkauan gratis.`,
    thumbnail_url: null,
    meta_title: "Cara Pasang WiFi Tanpa Kabel XL Home di Purwodadi | Grobogan",
    meta_description:
      "Panduan alur dan syarat pemasangan XL Home hingga 1 Gbps tanpa kabel di Purwodadi, Grobogan. Cek jangkauan gratis via WhatsApp.",
    is_published: true,
    published_at: "2026-01-03T00:00:00.000Z",
    created_at: "2026-01-03T00:00:00.000Z",
    updated_at: "2026-01-03T00:00:00.000Z",
  },
  {
    id: "seed-artikel-2",
    title: "Rekomendasi Paket Internet Rumah Up To 1 Gbps di Grobogan",
    slug: "rekomendasi-paket-internet-rumah-100-mbps-grobogan",
    excerpt:
      "Bingung memilih paket internet rumah di Grobogan? Ini pertimbangan kecepatan hingga 1 Gbps untuk keluarga dan usaha.",
    content: `## Mengapa Up To 1 Gbps?

Kecepatan hingga 1 Gbps sudah lebih dari cukup untuk:

- Streaming Netflix/YouTube di beberapa perangkat sekaligus
- Meeting online (Zoom/Google Meet) tanpa lag
- Main game online dengan ping stabil
- Upload tugas dan file berukuran besar

## Tips Memilih

Sesuaikan paket dengan jumlah penghuni rumah dan jenis aktivitas. Untuk usaha kecil atau kos, pilih paket yang mendukung banyak perangkat sekaligus.

Hubungi Brian untuk rekomendasi paket sesuai kebutuhan Anda di area Grobogan.`,
    thumbnail_url: null,
    meta_title: "Rekomendasi Paket Internet Rumah Up To 1 Gbps di Grobogan",
    meta_description:
      "Pertimbangan memilih paket internet rumah hingga 1 Gbps di Grobogan untuk keluarga, kos, dan usaha. Konsultasi gratis via WhatsApp.",
    is_published: true,
    published_at: "2026-01-04T00:00:00.000Z",
    created_at: "2026-01-04T00:00:00.000Z",
    updated_at: "2026-01-04T00:00:00.000Z",
  },
];
