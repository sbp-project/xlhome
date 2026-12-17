import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/data";
import { site } from "@/lib/site";
import { formatDateID } from "@/lib/format";
import CtaWhatsApp from "@/components/CtaWhatsApp";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Artikel & Info XL Home Grobogan",
  description:
    "Kumpulan artikel dan informasi seputar pemasangan WiFi XL Home hingga 1 Gbps tanpa kabel di Kabupaten Grobogan.",
  alternates: { canonical: "/artikel" },
  openGraph: {
    title: "Artikel & Info XL Home Grobogan",
    description:
      "Edukasi dan info pemasangan XL Home hingga 1 Gbps area Grobogan.",
    url: `${site.url.replace(/\/$/, "")}/artikel`,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function ArtikelListPage() {
  const articles = await getArticles();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-[#0054A6]">Artikel &amp; Info</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Informasi dan panduan seputar pemasangan XL Home hingga 1 Gbps di area{" "}
        {site.area}.
      </p>

      <div className="mt-8 space-y-4">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/artikel/${article.slug}`}
            className="block rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-slate-800 hover:text-[#0070BA]">
              {article.title}
            </h2>
            {article.excerpt && (
              <p className="mt-2 text-sm text-slate-500">{article.excerpt}</p>
            )}
            {formatDateID(article.published_at) && (
              <p className="mt-3 text-xs text-slate-400">
                {formatDateID(article.published_at)}
              </p>
            )}
          </Link>
        ))}
      </div>

      {articles.length === 0 && (
        <p className="mt-8 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          Belum ada artikel yang diterbitkan.
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <CtaWhatsApp label="Konsultasi via WhatsApp" />
      </div>
    </main>
  );
}
