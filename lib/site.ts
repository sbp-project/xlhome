export const site = {
  name: "XL Home Grobogan",
  tagline: "WiFi Tanpa Kabel Up To 1 Gbps",
  aeName: "Brian",
  waNumber: process.env.NEXT_PUBLIC_WA_NUMBER ?? "6281958776701",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  area: "Kabupaten Grobogan",
  kecamatan: [
    "Purwodadi",
    "Gubug",
    "Godong",
    "Wirosari",
    "Toroh",
    "Brati",
    "Geyer",
    "Tegowanu",
    "Penawangan",
    "Kradenan",
    "Gabus",
    "Tawangharjo",
    "Pulokulon",
    "Karangrayung",
    "Klambu",
    "Wonosari",
    "Ngaringan",
    "Grobogan",
  ],
};

/**
 * Membuat link WhatsApp dengan pesan pre-filled ke AE (Brian).
 */
export function waLink(message?: string) {
  const text =
    message ??
    `Halo Mas ${site.aeName}, saya mau cek jaringan XL Home hingga 1 Gbps di ${site.area}.`;
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(text)}`;
}
