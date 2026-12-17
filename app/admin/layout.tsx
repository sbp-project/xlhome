import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SignOutButton from "@/components/admin/SignOutButton";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Panel Admin - XL Home Grobogan",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/artikel", label: "Artikel" },
  { href: "/admin/promo", label: "Promo" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="XL Home Grobogan"
              width={640}
              height={199}
              className="h-6 w-auto"
            />
            <span className="text-sm font-bold text-[#0054A6]">Panel Admin</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" className="text-slate-500 hover:text-[#0070BA]">
              Lihat Situs
            </Link>
            <SignOutButton />
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 px-4 pb-2 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0070BA]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {!isSupabaseConfigured() && (
        <div className="bg-amber-50 px-4 py-2 text-center text-xs text-amber-700">
          Supabase belum dikonfigurasi. Isi <code>.env.local</code> untuk
          mengaktifkan penyimpanan data. Saat ini panel hanya menampilkan data
          contoh (read-only).
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
