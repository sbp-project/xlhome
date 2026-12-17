import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getArticleBySlug, getArticles } from "@/lib/data";
import { site, waLink } from "@/lib/site";
import { formatDateID } from "@/lib/format";
import JsonLd from "@/components/JsonLd";

export const revalidate = 300;

const BASE = site.url.replace(/\/$/, "");

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Artikel tidak ditemukan" };

  const title = article.meta_title || article.title;
  const description =
    article.meta_description || article.excerpt || undefined;

  return {
    title,
    description,
    alternates: { canonical: `/artikel/${article.slug}` },
    openGraph: {
      title,
      description,
      url: `${BASE}/artikel/${article.slug}`,
      siteName: site.name,
      locale: "id_ID",
      type: "article",
      images: article.thumbnail_url ? [article.thumbnail_url] : undefined,
    },
  };
}

export default async function ArtikelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const html = await marked.parse(article.content ?? "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.meta_title || article.title,
    description: article.meta_description || article.excerpt || undefined,
    image: article.thumbnail_url ? [article.thumbnail_url] : undefined,
    datePublished: article.published_at || article.created_at,
    dateModified: article.updated_at || article.published_at || article.created_at,
    author: { "@type": "Person", name: site.aeName },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${BASE}/artikel/${article.slug}`,
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={jsonLd} />

      <Link href="/artikel" className="text-sm text-[#0070BA] hover:underline">
        &larr; Semua artikel
      </Link>

      <article className="mt-4">
        <h1 className="text-3xl font-bold leading-tight text-[#0054A6]">
          {article.title}
        </h1>
        {formatDateID(article.published_at) && (
          <p className="mt-2 text-sm text-slate-400">
            Dipublikasikan {formatDateID(article.published_at)}
          </p>
        )}

        {article.thumbnail_url && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
            <Image
              src={article.thumbnail_url}
              alt={`Ilustrasi artikel ${article.title}`}
              width={1200}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        )}

        <div
          className="prose-xlm mt-6 max-w-none leading-relaxed text-slate-700"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <div className="mt-10 rounded-2xl bg-[#0054A6] p-6 text-center">
        <h2 className="text-xl font-bold text-white">
          Butuh pasang WiFi di area Grobogan?
        </h2>
        <p className="mt-2 text-sm text-blue-100">
          Konsultasi dan cek jangkauan gratis bersama {site.aeName}.
        </p>
        <a
          href={waLink(
            `Halo Mas ${site.aeName}, saya membaca artikel "${article.title}" dan mau tanya soal pasang XL Home di ${site.area}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1eb457]"
        >
          Chat via WhatsApp
        </a>
      </div>
    </main>
  );
}
