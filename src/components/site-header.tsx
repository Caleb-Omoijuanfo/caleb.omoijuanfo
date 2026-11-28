import Link from "next/link";
import { site } from "@/content/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-[17px] font-bold tracking-tight text-ink"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-7 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden text-muted transition-colors hover:text-ink sm:inline"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-ink px-[18px] py-3 text-white transition-opacity hover:opacity-85"
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
