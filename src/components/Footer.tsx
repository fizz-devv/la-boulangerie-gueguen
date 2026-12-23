import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { BAKERY, NAV_LINKS } from "@/data/bakery";

export function Footer() {
  return (
    <footer className="bg-cocoa text-cream/90 pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-gueguen.jpg"
                alt="Logo La Boulangerie Guéguen"
                className="h-12 w-12 rounded-full border border-cream/25 object-cover"
              />
              <div>
                <p className="font-display text-2xl font-semibold text-cream leading-none">
                  La Boulangerie Guéguen
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-wheat-soft">
                  Boulangerie · Pâtisserie · Traiteur
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/75 max-w-xs">
              Maison artisanale reprise par Yannick &amp; Stéphanie Guéguen en 2021, au cœur du bourg du Faou. Pains certifiés Bio, viennoiseries et pause midi.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-wheat-soft">
              Découvrir
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-cream/65 transition-colors hover:text-cream"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-wheat-soft">
              Boutique &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wheat-soft" />
                <a
                  href={BAKERY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  {BAKERY.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-wheat-soft" />
                <a href={BAKERY.phoneHref} className="hover:text-cream transition-colors">
                  {BAKERY.phone}
                </a>
                <span className="text-cream/40">·</span>
                <a href={BAKERY.mobileHref} className="hover:text-cream transition-colors">
                  {BAKERY.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-wheat-soft" />
                <a href={BAKERY.emailHref} className="hover:text-cream transition-colors break-all">
                  {BAKERY.email}
                </a>
              </li>
              <li>
                <a
                  href={BAKERY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-wheat-soft hover:text-cream transition-colors"
                >
                  Suivre sur Facebook
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6 flex flex-col gap-2 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BAKERY.name} — {BAKERY.city} ({BAKERY.department}).</p>
          <p>Mar, Jeu, Sam : 7h–13h30 / 15h–19h · Mer, Ven : 7h–19h · Dim : 7h–13h · Lun : fermé</p>
        </div>
      </div>
    </footer>
  );
}
