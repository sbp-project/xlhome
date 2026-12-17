import ArticleForm from "@/components/admin/ArticleForm";

export const metadata = { title: "Edit Artikel - Panel Admin" };

export default async function AdminArtikelEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ArticleForm id={id} />;
}
