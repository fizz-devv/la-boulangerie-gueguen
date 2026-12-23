import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, ArrowRight } from "lucide-react";
import { BREAD_LIST, BAKERY, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Pains & Fournil",
  description:
    "Découvrez le fournil de La Boulangerie Guéguen au Faou : baguette de tradition Label Rouge, pains certifiés Bio vendus au poids, boule aux céréales et pain sarrasin-comté-noix.",
  alternates: { canonical: `${SITE_URL}/fournil` },
};

export default function FournilPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16 space-y-16">
      {/* Bloc 1 — Savoir-faire du fournil */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-bio/25 bg-bio-soft px-3 py-1 text-xs font-medium text-bio">
            <Leaf className="h-3.5 w-3.5" />
            {BAKERY.organicCert}
          </span>
          <h1 className="font-display text-4xl font-semibold leading-tight text-cocoa sm:text-5xl">
            Le fournil, entre farine Label Rouge et pains Bio
          </h1>
          <p className="text-[0.98rem] leading-relaxed text-roast">
            Avec vingt ans de métier derrière lui, Yannick Guéguen a repris l’atelier et la boutique du Faou avec Stéphanie en novembre 2021. Chaque fournée repose sur une fermentation maîtrisée pour obtenir une mie alvéolée qui se conserve bien.
          </p>
          <p className="text-[0.98rem] leading-relaxed text-roast">
            Les céréales utilisées dans nos pains spéciaux sont torréfiées au fournil par nos soins, et notre gamme de pains certifiés Bio est engagée depuis 2021 auprès de Bureau Veritas Certification France.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 items-start gap-4">
          <div className="overflow-hidden rounded-3xl border border-line bg-linen">
            <img
              src="/images/pain-mie-alveolee.jpg"
              alt="Tranche de pain au levain à mie alvéolée dans son panier"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-line bg-linen mt-6">
            <img
              src="/images/baguettes-graines.jpg"
              alt="Baguettes rustiques aux graines et pavot dans une corbeille"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="editorial-rule" />

      {/* Bloc 2 — Gamme de pains */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
            Nos pains du quotidien
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-cocoa sm:text-4xl">
            À la pièce ou au poids
          </h2>

          <ul className="mt-7 divide-y divide-line border-y border-line">
            {BREAD_LIST.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="pr-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-2xl font-semibold text-cocoa">
                      {item.name}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide ${
                        item.tag === "Bio"
                          ? "bg-bio-soft text-bio"
                          : "bg-linen text-roast"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-roast">{item.note}</p>
                </div>
                <span className="text-sm font-semibold text-wheat shrink-0">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/douceurs"
              className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-medium text-cream hover:bg-roast transition-colors"
            >
              Viennoiseries &amp; pâtisseries
              <ArrowRight className="h-4 w-4 text-wheat-soft" />
            </Link>
            <Link
              href="/boutique"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-linen px-5 py-2.5 text-sm font-medium text-cocoa hover:border-wheat transition-colors"
            >
              Voir les horaires
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-line bg-linen shadow-[0_14px_34px_rgba(58,33,22,0.08)]">
            <img
              src="/images/baguette-campagne.jpg"
              alt="Baguette de tradition française et pain de campagne sur planche en bois"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
