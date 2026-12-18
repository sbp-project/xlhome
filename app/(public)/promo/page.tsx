import type { Metadata } from "next";
import Link from "next/link";
import { getPromos } from "@/lib/data";
import { site } from "@/lib/site";
import { formatDateID, formatPrice } from "@/lib/format";
import CtaWhatsApp from "@/components/CtaWhatsApp";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Promo XL Home Grobogan - Paket WiFi Cepat & Stabil",
  description:
    "Daftar promo aktif XL Home WiFi tanpa kabel dengan internet cepat & stabil area Kabupaten Grobogan. Harga hemat, instalasi cepat, cek jangkauan gratis.",
  alternates: { canonical: "/promo" },
  openGraph: {
    title: "Promo XL Home Grobogan - Paket WiFi Cepat & Stabil",
    description:
      "Promo aktif XL Home area Grobogan dengan internet cepat & stabil. Cek jangkauan gratis via WhatsApp.",
    url: `${site.url.replace(/\/$/, "")}/promo`,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function PromoListPage() {
  const promos = await getPromos();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-[#0054A6]">Promo XL Home Grobogan</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Pilihan paket WiFi tanpa kabel dengan internet cepat &amp; stabil untuk area {site.area}. Promo dapat
        berubah sewaktu-waktu sesuai ketersediaan jaringan dan stok perangkat.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {promos.map((promo) => (
          <Link
            key={promo.id}
            href={`/promo/${promo.slug}`}
            className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
              promo.is_featured ? "border-[#25D366] ring-1 ring-[#25D366]" : "border-slate-100"
            }`}
          >
            {promo.is_featured && (
              <span className="mb-2 w-fit rounded-full bg-[#25D366]/10 px-2 py-0.5 text-xs font-semibold text-[#1a9c4a]">
                Unggulan
              </span>
            )}
            <h2 className="text-lg font-bold text-[#0054A6]">{promo.title}</h2>
            <p className="mt-1 font-semibold text-[#25D366]">{formatPrice(promo.price_text)}</p>
            {promo.speed_text && (
              <p className="text-sm text-slate-500">{promo.speed_text}</p>
            )}
            <p className="mt-3 line-clamp-3 flex-1 text-sm text-slate-500">
              {promo.subtitle || promo.description}
            </p>
            {formatDateID(promo.valid_until) && (
              <p className="mt-3 text-xs text-slate-400">
                Berlaku s/d {formatDateID(promo.valid_until)}
              </p>
            )}
          </Link>
        ))}
      </div>

      {promos.length === 0 && (
        <p className="mt-8 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          Belum ada promo aktif saat ini. Hubungi kami via WhatsApp untuk informasi
          terbaru.
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <CtaWhatsApp label="Tanya Promo via WhatsApp" />
      </div>
    </main>
  );
}
