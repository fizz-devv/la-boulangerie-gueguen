import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Car,
  ExternalLink,
  Navigation,
} from "lucide-react";
import { BAKERY, OPENING_HOURS, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Boutique & Horaires",
  description:
    "Adresse, horaires d'ouverture, téléphone, e-mail et itinéraire Google Maps pour rejoindre La Boulangerie Guéguen au 5 Place Saint-Joseph, 29590 Le Faou.",
  alternates: { canonical: `${SITE_URL}/boutique` },
};

export default function BoutiquePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16 space-y-14">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
          Venir nous voir
        </p>
        <h1 className="font-display mt-1 text-4xl font-semibold text-cocoa sm:text-5xl">
          Boutique, horaires &amp; contact
        </h1>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-roast">
          Au centre du bourg du Faou, à côté de l’église Saint-Sauveur et à quelques minutes d’Hanvec, Rosnoën et L’Hôpital-Camfrout.
        </p>
      </div>

      {/* Bloc 1 — Horaires + Coordonnées */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-3xl border border-line bg-linen/60 p-7">
          <h2 className="font-display text-3xl font-semibold text-cocoa">
            Horaires d’ouverture
          </h2>
          <ul className="mt-5 divide-y divide-line">
            {OPENING_HOURS.map((row) => (
              <li
                key={row.day}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <span className="font-semibold text-cocoa">{row.day}</span>
                <span
                  className={
                    row.isClosed
                      ? "text-roast/60 italic"
                      : "text-roast text-right font-medium"
                  }
                >
                  {row.hours}
                  {row.isContinuous ? " (continu)" : ""}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-roast/75">
            Ouvertures particulières annoncées sur notre page Facebook.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-6 rounded-3xl border border-line bg-cream p-7">
          <div className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-cocoa">
              Coordonnées directes
            </h2>

            <div className="space-y-4 text-sm text-roast">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-wheat" />
                <div>
                  <p className="font-semibold text-cocoa">{BAKERY.fullAddress}</p>
                  <p className="text-xs text-roast/80">Finistère · Bretagne</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-wheat" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={BAKERY.phoneHref}
                    className="font-semibold text-cocoa hover:text-wheat transition-colors"
                  >
                    {BAKERY.phone}
                  </a>
                  <span className="text-line">|</span>
                  <a
                    href={BAKERY.mobileHref}
                    className="font-medium text-roast hover:text-wheat transition-colors"
                  >
                    {BAKERY.mobile}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-wheat" />
                <a
                  href={BAKERY.emailHref}
                  className="font-medium text-cocoa hover:text-wheat transition-colors break-all"
                >
                  {BAKERY.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-wheat" />
                <p>{BAKERY.payments.join(" · ")}</p>
              </div>

              <div className="flex items-start gap-3">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-wheat" />
                <p>{BAKERY.access}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BAKERY.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-3 text-sm font-medium text-cream hover:bg-roast transition-colors"
            >
              <Navigation className="h-4 w-4 text-wheat-soft" />
              Itinéraire Google Maps
            </a>
            <a
              href={BAKERY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-linen px-5 py-3 text-sm font-medium text-cocoa hover:border-wheat transition-colors"
            >
              Facebook
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Carte Google Maps + Patrimoine local Le Faou */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-8 overflow-hidden rounded-3xl border border-line bg-linen min-h-[340px]">
          <iframe
            title="Localisation La Boulangerie Guéguen sur Google Maps"
            src={BAKERY.googleEmbedUrl}
            className="h-full min-h-[340px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <figure className="lg:col-span-4 overflow-hidden rounded-3xl border border-line bg-linen flex flex-col">
          <img
            src="/images/le-faou-eglise.jpg"
            alt="Église Saint-Sauveur du Faou dans le Finistère"
            className="aspect-[4/5] lg:aspect-auto lg:flex-1 w-full object-cover object-top"
          />
          <figcaption className="px-4 py-3 text-xs text-roast bg-cream">
            Le Faou (29590) · Église Saint-Sauveur, à deux pas de la place Saint-Joseph
          </figcaption>
        </figure>
      </section>
    </div>
  );
}
