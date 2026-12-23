import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import {
  VIENNOISERIES,
  PASTRIES_AND_BRETON,
  BAKERY,
  SITE_URL,
} from "@/data/bakery";

export const metadata: Metadata = {
  title: "Viennoiseries & Pâtisseries",
  description:
    "Croissants au beurre et au sarrasin, brioches maison, éclairs, tartes, kouign-amann, palets bretons et crêpes fraîches à La Boulangerie Guéguen au Faou.",
  alternates: { canonical: `${SITE_URL}/douceurs` },
};

export default function DouceursPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16 space-y-16">
      {/* Bloc 1 — Viennoiseries & brioches */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 grid grid-cols-2 items-start gap-4">
          <div className="overflow-hidden rounded-3xl border border-line bg-linen">
            <img
              src="/images/croissants-dores.jpg"
              alt="Croissants dorés et feuilletés à la sortie du four"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-line bg-linen mt-8">
            <img
              src="/images/brioche-tranchee.jpg"
              alt="Brioche maison tranchée accompagnée de beurre et d'œufs"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
            Au petit-déjeuner &amp; au goûter
          </p>
          <h1 className="font-display mt-1 text-4xl font-semibold text-cocoa sm:text-5xl">
            Viennoiseries &amp; brioches maison
          </h1>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-roast max-w-xl">
            Feuilletage doré chaque matin et brioches moelleuses déclinées selon les envies de la maison.
          </p>

          <ul className="mt-7 divide-y divide-line border-y border-line">
            {VIENNOISERIES.map((item) => (
              <li key={item.name} className="py-4">
                <h2 className="font-display text-2xl font-semibold text-cocoa">
                  {item.name}
                </h2>
                <p className="mt-1 text-sm text-roast">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="editorial-rule" />

      {/* Bloc 2 — Pâtisseries & spécialités bretonnes */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
            Finistère &amp; pâtisserie traditionnelle
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-cocoa sm:text-4xl">
            Pâtisseries &amp; spécialités bretonnes
          </h2>

          <ul className="mt-7 divide-y divide-line border-y border-line">
            {PASTRIES_AND_BRETON.map((item) => (
              <li key={item.name} className="py-4">
                <h3 className="font-display text-xl font-semibold text-cocoa">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-sm text-roast">{item.note}</p>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={BAKERY.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-medium text-cream hover:bg-roast transition-colors"
            >
              <Phone className="h-4 w-4 text-wheat-soft" />
              Commander un gâteau
            </a>
            <Link
              href="/traiteur"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-medium text-cocoa hover:border-wheat transition-colors"
            >
              Pause midi &amp; traiteur
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl border border-line bg-linen">
            <img
              src="/images/eclairs-vitrine.jpg"
              alt="Éclairs artisanaux glacés en vitrine"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs font-medium text-roast">
              Éclairs &amp; pâtisseries de vitrine
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-line bg-linen">
            <img
              src="/images/kouign-amann.jpg"
              alt="Kouign-amann breton caramélisé au beurre"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs font-medium text-roast">
              Kouign-amann, spécialité bretonne
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
