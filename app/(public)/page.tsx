import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { getFeaturedPromos, getLatestArticles } from "@/lib/data";
import { formatDateID, formatPrice } from "@/lib/format";
import CtaWhatsApp from "@/components/CtaWhatsApp";
import JsonLd from "@/components/JsonLd";

export const revalidate = 300;

const BASE = site.url.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "XL Home Grobogan - Internet Rumah Cepat & Stabil",
  description:
    "Pasang WiFi rumah tanpa kabel XL Home dengan internet cepat & stabil di Kabupaten Grobogan. Cek jangkauan gratis area Purwodadi, Gubug, Godong, Wirosari dan sekitarnya.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "XL Home Grobogan - Internet Rumah Cepat & Stabil",
    description:
      "Internet rumah cepat & stabil tanpa kabel optik untuk warga Kabupaten Grobogan. Cek jangkauan gratis via WhatsApp.",
    url: BASE,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
  },
};

const keunggulan = [
  {
    title: "Tanpa Kabel Fiber",
    desc: "Tidak perlu menarik kabel optik panjang ke dalam rumah.",
    icon: (
      <path d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" />
    ),
  },
  {
    title: "Kecepatan Up To 100 Mbps",
    desc: "Streaming, kerja remote, dan kelas online lancar.",
    icon: <path d="M4 12a8 8 0 0 1 16 0M8 12a4 4 0 0 1 8 0M12 16h.01" />,
  },
  {
    title: "Instalasi Cepat",
    desc: "Proses pasang praktis setelah jangkauan terverifikasi.",
    icon: <path d="M12 8v4l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />,
  },
  {
    title: "Resmi XL Home",
    desc: "Dilayani Account Executive resmi area Grobogan.",
    icon: <path d="m9 12 2 2 4-4M12 3l7 4v5c0 4.4-3 8.4-7 9-4-.6-7-4.6-7-9V7l7-4z" />,
  },
];

const faq = [
  {
    q: "Apakah harus tarik kabel optik?",
    a: "Tidak. XL Home memakai koneksi tanpa kabel, sehingga proses pemasangan lebih praktis.",
  },
  {
    q: "Berapa lama proses instalasi?",
    a: "Setelah jangkauan dan stok perangkat terverifikasi, jadwal instalasi biasanya bisa disepakati dengan cepat.",
  },
  {
    q: "Apa saja syarat pendaftarannya?",
    a: "Fotokopi KTP/KK, foto rumah, foto meteran listrik, dan lokasi dalam area jangkauan.",
  },
  {
    q: "Apakah bisa untuk usaha atau kos?",
    a: "Bisa. Kecepatan up to 100 Mbps cukup untuk banyak perangkat sekaligus, cocok untuk rumah, kos, dan tempat usaha.",
  },
];

export default async function HomePage() {
  const [promos, articles] = await Promise.all([
    getFeaturedPromos(3),
    getLatestArticles(3),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: `Layanan pemasangan XL Home untuk internet rumah cepat & stabil di area ${site.area}.`,
    url: BASE,
    telephone: `+${site.waNumber}`,
    areaServed: site.kecamatan.map((name) => ({
      "@type": "City",
      name: `${name}, Grobogan`,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Purwodadi",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
  };

  return (
    <main className="flex-1">
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="bg-gradient-to-b from-[#eaf6ff] to-white px-4 py-14 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0070BA] shadow-sm">
            Area {site.area}
          </p>
          <h1 className="text-3xl font-bold leading-tight text-[#0054A6] sm:text-4xl">
            WiFi Tanpa Kabel, Internet Cepat &amp; Stabil untuk Warga Kabupaten Grobogan
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            Pasang XL Home tanpa ribet tarik kabel optik. Cocok untuk rumah, kos,
            dan tempat usaha di Purwodadi &amp; sekitarnya.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaWhatsApp label="Cek Jangkauan Gratis" />
            <Link
              href="/promo"
              className="rounded-full border border-[#0070BA] px-6 py-3 font-semibold text-[#0070BA] transition hover:bg-[#0070BA] hover:text-white"
            >
              Lihat Promo
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        {/* KEUNGGULAN */}
        <section className="py-10">
          <h2 className="mb-6 text-center text-2xl font-bold text-[#0054A6]">
            Keunggulan XL Home
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {keunggulan.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf6ff] text-[#0070BA]">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </span>
                <h3 className="mt-3 font-semibold text-slate-800">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROMO */}
        <section className="py-6">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-[#0054A6]">Promo Terbaru</h2>
            <Link href="/promo" className="text-sm font-semibold text-[#0070BA] hover:underline">
              Lihat semua
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promos.map((promo) => (
              <Link
                key={promo.id}
                href={`/promo/${promo.slug}`}
                className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-lg font-bold text-[#0054A6]">{promo.title}</p>
                <p className="mt-1 font-semibold text-[#25D366]">{formatPrice(promo.price_text)}</p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                  {promo.subtitle || promo.description}
                </p>
              </Link>
            ))}
            {promos.length === 0 && (
              <p className="text-sm text-slate-500">
                Belum ada promo aktif. Hubungi kami via WhatsApp untuk info terbaru.
              </p>
            )}
          </div>
        </section>

        {/* AREA LAYANAN */}
        <section className="py-10">
          <h2 className="mb-4 text-2xl font-bold text-[#0054A6]">
            Area Layanan di Kabupaten Grobogan
          </h2>
          <div className="flex flex-wrap gap-2">
            {site.kecamatan.map((kec) => (
              <span
                key={kec}
                className="rounded-full bg-[#eaf6ff] px-3 py-1 text-sm font-medium text-[#0070BA]"
              >
                {kec}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Di luar daftar di atas? Konsultasikan lokasi Anda lewat WhatsApp untuk
            pengecekan jangkauan.
          </p>
        </section>

        {/* CARA PASANG */}
        <section className="py-6">
          <h2 className="mb-4 text-2xl font-bold text-[#0054A6]">
            Cara Pasang &amp; Syarat
          </h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              "Hubungi AE via WhatsApp dan kirim lokasi pemasangan.",
              "Tim melakukan pengecekan jangkauan jaringan.",
              "Jadwal instalasi disepakati bersama.",
              "Perangkat dipasang dan internet siap dipakai.",
            ].map((step, i) => (
              <li
                key={step}
                className="flex gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0070BA] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-600">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
            <span className="font-semibold text-[#0070BA]">Syarat:</span> KTP/KK, foto rumah, foto meteran listrik, dan lokasi dalam area jangkauan.
          </p>
        </section>

        {/* FAQ */}
        <section className="py-10">
          <h2 className="mb-4 text-2xl font-bold text-[#0054A6]">FAQ</h2>
          <div className="space-y-3">
            {faq.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <summary className="cursor-pointer font-semibold text-slate-800">
                  {item.q}
                </summary>
                <p className="mt-2 text-sm text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ARTIKEL */}
        <section className="py-6 pb-14">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-[#0054A6]">Artikel &amp; Info</h2>
            <Link href="/artikel" className="text-sm font-semibold text-[#0070BA] hover:underline">
              Lihat semua
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/artikel/${article.slug}`}
                className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="font-semibold text-slate-800 group-hover:text-[#0070BA]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-500">
                  {article.excerpt}
                </p>
                {formatDateID(article.published_at) && (
                  <p className="mt-3 text-xs text-slate-400">
                    {formatDateID(article.published_at)}
                  </p>
                )}
              </Link>
            ))}
            {articles.length === 0 && (
              <p className="text-sm text-slate-500">Belum ada artikel terbit.</p>
            )}
          </div>
        </section>
      </div>

      {/* CTA AKHIR */}
      <section className="bg-[#0054A6] px-4 py-14 text-center">
        <h2 className="text-2xl font-bold text-white">
          Siap pasang WiFi di rumah Anda?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-blue-100">
          Cek jangkauan gratis sekarang dan dapatkan info promo terbaru dari AE
          area Grobogan.
        </p>
        <div className="mt-6 flex justify-center">
          <CtaWhatsApp label="Daftar via WhatsApp" />
        </div>
      </section>
    </main>
  );
}
