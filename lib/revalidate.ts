/**
 * Meminta server merevalidasi cache halaman publik (best-effort).
 * Jika gagal, ISR tetap menyegarkan otomatis tiap 5 menit.
 */
export async function revalidatePaths(paths: string[]) {
  try {
    await fetch("/api/revalidate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paths }),
    });
  } catch {
    // diabaikan
  }
}
