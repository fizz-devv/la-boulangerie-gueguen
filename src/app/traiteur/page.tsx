import type { Metadata } from "next";
import { Phone, Mail, Navigation } from "lucide-react";
import { SNACKING_ITEMS, BAKERY, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Pause Midi & Traiteur",
  description:
    "Formule midi à 8,00 €, sandwichs frais sur pain tradition, quiches, pizzas, salades et offre traiteur sur commande à La Boulangerie Guéguen au Faou.",
  alternates: { canonical: `${SITE_URL}/traiteur` },
};

export default function TraiteurPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16 space-y-14">
      {/* Bloc 1 — Vitrine réelle snacking & formule midi */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
            Sur place à emporter · Le Faou
          </p>
          <h1 className="font-display mt-1 text-4xl font-semibold text-cocoa sm:text-5xl">
            Pause midi &amp; offre traiteur
          </h1>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-roast">
            Une halte gourmande au bourg du Faou, idéale entre deux rendez-vous ou avant de rejoindre la presqu’île de Crozon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <figure className="lg:col-span-7 overflow-hidden rounded-[28px] border border-line bg-linen shadow-[0_16px_38px_rgba(58,33,22,0.09)]">
            <img
              src="/images/comptoir-gueguen.jpg"
              alt="Vitrine snacking réelle de La Boulangerie Guéguen : sandwichs poulet curry, thon, camembert, quiches et salades"
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-roast bg-cream">
              <span className="font-medium text-cocoa">Notre vitrine du midi au 5 Place Saint-Joseph</span>
              <span>Poulet curry · Thon · Camembert · Complète · César</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 rounded-3xl border border-wheat/35 bg-linen p-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
              La formule complète
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold text-cocoa">8,00 €</span>
            </div>
            <ul className="space-y-2.5 text-sm text-roast border-t border-line pt-4">
              <li>1 sandwich au choix (pain tradition ou spéciaux)</li>
              <li>1 boisson 33 cl ou eau plate</li>
              <li>1 viennoiserie ou pâtisserie au choix</li>
            </ul>
            <p className="text-xs text-roast/80 pt-1">
              Titres Sodexo, carte bancaire et sans contact acceptés.
            </p>
          </div>
        </div>
      </section>

      <div className="editorial-rule" />

      {/* Bloc 2 — Carte salée & commandes traiteur */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold text-cocoa">
            Côté salé &amp; événements
          </h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {SNACKING_ITEMS.map((item) => (
              <li key={item.name} className="py-4">
                <h3 className="font-display text-2xl font-semibold text-cocoa">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-roast">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-line bg-cocoa p-7 text-cream space-y-4">
          <h2 className="font-display text-3xl font-semibold text-cream">
            Un repas de famille ou un événement ?
          </h2>
          <p className="text-sm leading-relaxed text-cream/80">
            Petits pains apéritifs, assortiments traiteur, gâteaux d’anniversaire ou pièces montées : appelez-nous ou passez à la boutique pour préparer votre commande.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={BAKERY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-cocoa hover:bg-linen transition-colors"
            >
              <Phone className="h-4 w-4 text-wheat" />
              Appeler · {BAKERY.phone}
            </a>
            <a
              href={BAKERY.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-medium text-cream hover:bg-cream/10 transition-colors"
            >
              <Mail className="h-4 w-4 text-wheat-soft" />
              {BAKERY.email}
            </a>
            <a
              href={BAKERY.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs text-wheat-soft hover:text-cream pt-1 transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" />
              Ouvrir l’itinéraire Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
