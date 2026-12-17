import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-100 bg-[#f7fafd]">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 text-sm text-slate-600 sm:grid-cols-3">
        <div>
          <p className="font-bold text-[#0054A6]">{site.name}</p>
          <p className="mt-1 text-xs leading-relaxed">
            {site.tagline} area {site.area}.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-700">Navigasi</p>
          <ul className="mt-2 space-y-1">
            <li>
              <Link href="/promo" className="hover:text-[#0070BA]">
                Promo
              </Link>
            </li>
            <li>
              <Link href="/artikel" className="hover:text-[#0070BA]">
                Artikel
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-[#0070BA]">
                Login Admin
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-700">Kontak</p>
          <p className="mt-2">
            {site.aeName} —{" "}
            <a
              href={`https://wa.me/${site.waNumber}`}
              className="font-semibold text-[#0070BA] underline"
            >
              +62 819-5877-6701
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-100 px-4 py-4 text-center text-[11px] leading-relaxed text-slate-500">
        Halaman ini dikelola oleh Account Executive resmi XL Home area {site.area}.
        Bukan situs korporat pusat PT XL Axiata Tbk.
      </div>
    </footer>
  );
}
