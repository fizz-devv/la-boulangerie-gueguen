"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BAKERY, NAV_LINKS } from "@/data/bakery";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label={`${BAKERY.name} — Retour à l'accueil`}
        >
          <img
            src="/images/logo-gueguen.jpg"
            alt="Logo La Boulangerie Guéguen"
            className="h-11 w-11 shrink-0 rounded-full border border-line object-cover shadow-xs transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="leading-tight">
            <span className="font-display block text-[1.3rem] xl:text-[1.42rem] font-semibold tracking-tight text-cocoa whitespace-nowrap">
              La Boulangerie Guéguen
            </span>
            <span className="block text-[0.68rem] font-medium uppercase tracking-[0.15em] text-wheat whitespace-nowrap">
              Maître artisan · Le Faou
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[0.83rem] font-medium transition-colors whitespace-nowrap ${
                  active ? "text-cocoa" : "text-roast hover:text-cocoa"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-wheat" />
                )}
              </Link>
            );
          })}
          <a
            href={BAKERY.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cocoa px-3.5 py-2 text-[0.8rem] font-medium text-cream transition-colors hover:bg-roast whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-wheat-soft" />
            {BAKERY.phone}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-linen text-cocoa lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-cream px-5 pb-6 pt-3 lg:hidden"
          aria-label="Menu mobile"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-xl px-4 py-3 text-[0.98rem] font-medium transition-colors ${
                      active
                        ? "bg-linen text-cocoa border-l-2 border-wheat"
                        : "text-roast hover:bg-linen/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-line flex items-center justify-between text-sm text-roast">
            <span>{BAKERY.fullAddress}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
