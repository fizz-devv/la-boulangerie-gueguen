import type { Metadata } from "next";
import { BAKERY, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${BAKERY.name}, ${BAKERY.fullAddress}.`,
  alternates: { canonical: `${SITE_URL}/mentions-legales` },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16 space-y-8">
      <h1 className="font-display text-4xl font-semibold text-cocoa">
        Mentions légales
      </h1>

      <section className="space-y-2 text-sm leading-relaxed text-roast border-t border-line pt-6">
        <h2 className="font-display text-2xl font-semibold text-cocoa">
          Éditeur de l’établissement
        </h2>
        <p><strong>Enseigne :</strong> {BAKERY.name}</p>
        <p><strong>Raison sociale :</strong> {BAKERY.legalName}</p>
        <p><strong>Gérant :</strong> {BAKERY.manager}</p>
        <p><strong>SIREN :</strong> {BAKERY.siren}</p>
        <p><strong>SIRET :</strong> {BAKERY.siret}</p>
        <p><strong>Activité (NAF/APE) :</strong> {BAKERY.naf}</p>
        <p><strong>Adresse :</strong> {BAKERY.fullAddress}</p>
        <p><strong>Téléphone :</strong> {BAKERY.phone} / {BAKERY.mobile}</p>
        <p><strong>E-mail :</strong> {BAKERY.email}</p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-roast border-t border-line pt-6">
        <h2 className="font-display text-2xl font-semibold text-cocoa">
          Certification Agriculture Biologique
        </h2>
        <p>
          Gamme de pains frais certifiés Bio depuis {BAKERY.organicSince} — organisme certificateur : Bureau Veritas Certification France.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-roast border-t border-line pt-6">
        <h2 className="font-display text-2xl font-semibold text-cocoa">
          Hébergement
        </h2>
        <p>
          Site hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
        </p>
      </section>
    </div>
  );
}
