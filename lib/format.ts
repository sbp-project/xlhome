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

/**
 * Format teks harga untuk tampilan: tambah mata uang "Rp" & pemisah ribuan,
 * tanpa menghapus keterangan seperti "/bulan". Teks tanpa angka dikembalikan apa adanya.
 * Contoh: "200000" -> "Rp 200.000"; "200000/bulan" -> "Rp 200.000/bulan";
 *         "Rp 200.000-an/bulan" -> "Rp 200.000-an/bulan"; "Gratis" -> "Gratis".
 */
export function formatPrice(value: string | null | undefined) {
  if (!value) return "";
  const str = value.trim();
  const match = str.match(/\d[\d.,]*/);
  if (!match || match.index === undefined) return str;
  const digits = match[0].replace(/\D/g, "");
  if (!digits) return str;
  const amount = `Rp ${new Intl.NumberFormat("id-ID").format(Number(digits))}`;
  const tail = str.slice(match.index + match[0].length).trim();
  if (!tail) return amount;
  return `${amount}${/^[/-]/.test(tail) ? "" : " "}${tail}`;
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
