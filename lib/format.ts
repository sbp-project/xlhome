/** Format angka ke Rupiah gaya Indonesia, contoh 200000 -> "Rp 200.000". */
export function formatIDR(value: number | string) {
  const digits = String(value).replace(/\D/g, "");
  if (!digits) return "";
  return `Rp ${new Intl.NumberFormat("id-ID").format(Number(digits))}`;
}

/** Ambil nilai angka murni dari teks harga, contoh "Rp 200.000/bulan" -> "200000". */
export function idrDigits(value: string | null | undefined) {
  if (!value) return "";
  return value.replace(/\D/g, "");
}

/** Format tanggal ke gaya Indonesia, contoh: 3 Januari 2026. */
export function formatDateID(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
