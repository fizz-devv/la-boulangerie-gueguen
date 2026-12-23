import Link from "next/link";
import { ArrowRight, Leaf, MapPin, Star, Clock, Navigation } from "lucide-react";
import { BAKERY, REVIEWS } from "@/data/bakery";

export default function HomePage() {
  return (
    <>
      {/* Bloc 1 — Hero éditorial chaleureux */}
      <section className="relative overflow-hidden border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bio/25 bg-bio-soft px-3 py-1 text-bio">
                <Leaf className="h-3.5 w-3.5" />
                Pains certifiés Bio
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-line bg-linen px-3 py-1 text-roast">
                <Star className="h-3.5 w-3.5 fill-wheat text-wheat" />
                {BAKERY.rating}/5 · {BAKERY.reviewCount} avis
              </span>
            </div>

            <h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-tight text-cocoa sm:text-6xl">
              Du vrai pain, cuit chaque matin au cœur du Faou.
            </h1>

            <p className="text-base leading-relaxed text-roast sm:text-[1.05rem] max-w-xl">
              Yannick &amp; Stéphanie Guéguen vous accueillent place Saint-Joseph avec leurs baguettes Label Rouge, pains certifiés Bio, viennoiseries, spécialités bretonnes et formules du midi.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/fournil"
                className="inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-roast"
              >
                Nos fournées
                <ArrowRight className="h-4 w-4 text-wheat-soft" />
              </Link>
              <a
                href={BAKERY.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cocoa/25 bg-transparent px-5 py-3 text-sm font-medium text-cocoa transition-colors hover:bg-linen"
              >
                <Navigation className="h-4 w-4 text-wheat" />
                Itinéraire
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs text-roast/85">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-wheat" />
                {BAKERY.fullAddress}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-wheat" />
                Ouvert mardi au dimanche · Lun. fermé
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[28px] border border-line bg-linen shadow-[0_18px_45px_rgba(58,33,22,0.10)]">
                <img
                  src="/images/pains-miches-bio.jpg"
                  alt="Miches de pain artisanal farinées dans la corbeille en bois"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-line bg-cream/95 px-4 py-3 shadow-md backdrop-blur-sm absolute -bottom-5 -left-5">
                <img
                  src="/images/logo-gueguen.jpg"
                  alt="Emblème La Boulangerie Guéguen"
                  className="h-11 w-11 rounded-full border border-line object-cover"
                />
                <div className="leading-snug">
                  <p className="text-xs font-semibold text-cocoa">Formule midi · 8,00 €</p>
                  <p className="text-[0.72rem] text-roast">Sandwich · Boisson · Dessert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Trois univers de la maison */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
              À la vitrine chaque jour
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-cocoa sm:text-4xl">
              Le fournil, le sucré &amp; la pause midi
            </h2>
          </div>
          <Link
            href="/boutique"
            className="text-sm font-medium text-roast hover:text-cocoa inline-flex items-center gap-1"
          >
            Horaires &amp; accès
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {[
            {
              href: "/fournil",
              title: "Pains & Fournil",
              desc: "Baguette de tradition Label Rouge à 1,05 €, pains certifiés Bio au poids, boule aux céréales et pain sarrasin-comté-noix.",
              img: "/images/pain-mie-alveolee.jpg",
              alt: "Pain au levain à mie alvéolée dans un panier en osier",
              cta: "Voir nos pains",
            },
            {
              href: "/douceurs",
              title: "Viennoiseries & Pâtisseries",
              desc: "Croissants au beurre et au sarrasin, brioches maison, éclairs, tartes, kouign-amann, palets et crêpes fraîches.",
              img: "/images/viennoiseries-atelier.jpg",
              alt: "Assortiment de viennoiseries et brioches artisanales",
              cta: "Voir les douceurs",
            },
            {
              href: "/traiteur",
              title: "Pause Midi & Traiteur",
              desc: "Sandwichs sur pain tradition, quiches, pizzas, salades fraîches, formule midi à 8,00 € et pièces sur commande.",
              img: "/images/comptoir-gueguen.jpg",
              alt: "Comptoir snacking réel de La Boulangerie Guéguen au Faou",
              cta: "Découvrir le salé",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-linen/50 transition-all duration-200 hover:-translate-y-0.5 hover:border-wheat/50 hover:shadow-[0_14px_34px_rgba(58,33,22,0.08)]"
            >
              <div className="overflow-hidden aspect-[4/3] bg-butter">
                <img
                  src={card.img}
                  alt={card.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-cocoa">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-roast">
                  {card.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-wheat group-hover:text-cocoa transition-colors">
                  {card.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bloc 3 — Avis clients & esprit de village */}
      <section className="border-t border-line bg-linen/65">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat">
                Retours de nos clients
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-cocoa sm:text-4xl">
                {BAKERY.rating}/5 sur {BAKERY.reviewCount} avis
              </h2>
            </div>
            <p className="text-sm text-roast">
              À deux pas de l’église Saint-Sauveur, sur la route de la presqu’île de Crozon.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((review) => (
              <figure
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-line bg-cream p-5"
              >
                <div>
                  <div className="flex gap-0.5 text-wheat" aria-label={`${review.rating} sur 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-wheat" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-roast">
                    « {review.text} »
                  </blockquote>
                </div>
                <figcaption className="mt-4 pt-3 border-t border-line/70 text-xs font-semibold text-cocoa">
                  {review.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
