export const site = {
  name: "XL Home Grobogan",
  tagline: "Internet Cepat & Stabil",
  aeName: "Brian",
  waNumber: process.env.NEXT_PUBLIC_WA_NUMBER ?? "6281958776701",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://xlhomepurwodadi.biz.id",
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
    `Halo Mas ${site.aeName}, saya mau cek jaringan XL Home (internet cepat & stabil) di ${site.area}.`;
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(text)}`;
}
