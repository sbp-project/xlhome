import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/promo", label: "Promo" },
  { href: "/artikel", label: "Artikel" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" aria-label="XL Home Grobogan - Beranda">
          <Image
            src="/logo.png"
            alt="XL Home Grobogan"
            width={640}
            height={199}
            className="h-7 w-auto sm:h-8"
            priority
          />
        </Link>

        <div className="flex items-center gap-1 text-sm sm:gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-2 py-1 font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0070BA] sm:px-3"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/${site.waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#25D366] px-4 py-1.5 font-semibold text-white transition hover:bg-[#1eb457] sm:inline-block"
          >
            Hubungi
          </a>
        </div>
      </nav>
    </header>
  );
}
