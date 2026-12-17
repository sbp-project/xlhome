import PromoForm from "@/components/admin/PromoForm";

export const metadata = { title: "Edit Promo - Panel Admin" };

export default async function AdminPromoEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PromoForm id={id} />;
}
