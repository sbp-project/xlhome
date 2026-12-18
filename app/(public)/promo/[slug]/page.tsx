import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPromoBySlug, getPromos } from "@/lib/data";
import { site, waLink } from "@/lib/site";
import { formatDateID, formatPrice, idrDigits } from "@/lib/format";
import CtaWhatsApp from "@/components/CtaWhatsApp";
import JsonLd from "@/components/JsonLd";

export const revalidate = 300;

const BASE = site.url.replace(/\/$/, "");

export async function generateStaticParams() {
  const promos = await getPromos();
  return promos.map((promo) => ({ slug: promo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const promo = await getPromoBySlug(slug);
  if (!promo) return { title: "Promo tidak ditemukan" };

  const title = `${promo.title} - Promo XL Home Grobogan`;
  const description =
    promo.subtitle ||
    promo.description ||
    `Promo XL Home dengan internet cepat & stabil di area ${site.area}.`;

  return {
    title,
    description,
    alternates: { canonical: `/promo/${promo.slug}` },
    openGraph: {
      title,
      description,
      url: `${BASE}/promo/${promo.slug}`,
      siteName: site.name,
      locale: "id_ID",
      type: "website",
      images: promo.banner_url ? [promo.banner_url] : undefined,
    },
  };
}

export default async function PromoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const promo = await getPromoBySlug(slug);
  if (!promo) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: promo.title,
    description: promo.description || promo.subtitle || promo.title,
    serviceType: `Internet rumah ${promo.speed_text ?? "Up To 100 Mbps"}`,
    areaServed: site.area,
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      telephone: `+${site.waNumber}`,
    },
    offers: {
      "@type": "Offer",
      price: idrDigits(promo.price_text) || undefined,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      url: `${BASE}/promo/${promo.slug}`,
    },
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={jsonLd} />

      <Link href="/promo" className="text-sm text-[#0070BA] hover:underline">
        &larr; Semua promo
      </Link>

      {promo.banner_url && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100">
          <Image
            src={promo.banner_url}
            alt={`Banner promo ${promo.title}`}
            width={1200}
            height={600}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      )}

      <h1 className="mt-6 text-3xl font-bold text-[#0054A6]">{promo.title}</h1>
      {promo.subtitle && (
        <p className="mt-2 text-lg text-slate-600">{promo.subtitle}</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl bg-[#f7fafd] p-5">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Harga</p>
          <p className="text-2xl font-bold text-[#25D366]">{formatPrice(promo.price_text)}</p>
        </div>
        {promo.speed_text && (
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Kecepatan
            </p>
            <p className="text-2xl font-bold text-[#0054A6]">{promo.speed_text}</p>
          </div>
        )}
        {formatDateID(promo.valid_until) && (
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Berlaku s/d
            </p>
            <p className="font-semibold text-slate-700">
              {formatDateID(promo.valid_until)}
            </p>
          </div>
        )}
      </div>

      {promo.description && (
        <p className="mt-6 whitespace-pre-line leading-relaxed text-slate-700">
          {promo.description}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          Daftar atau tanyakan ketersediaan di lokasi Anda.
        </p>
        <a
          href={waLink(
            `Halo Mas ${site.aeName}, saya mau daftar promo "${promo.title}" XL Home di ${site.area}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1eb457]"
        >
          Daftar via WhatsApp
        </a>
      </div>

      <div className="mt-10">
        <CtaWhatsApp label="Cek Jangkauan Gratis" className="text-sm" />
      </div>
    </main>
  );
}
