"use client";

import Link from "next/link";
import { Phone, Navigation, Clock } from "lucide-react";
import { BAKERY } from "@/data/bakery";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-cream/98 backdrop-blur-md shadow-[0_-6px_24px_rgba(58,33,22,0.10)] md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="grid grid-cols-3 divide-x divide-line">
        <a
          href={BAKERY.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-3 text-cocoa active:bg-linen transition-colors"
        >
          <Phone className="h-4.5 w-4.5 text-wheat" />
          <span className="text-[0.72rem] font-semibold">Appeler</span>
        </a>
        <a
          href={BAKERY.googleDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-cocoa py-3 text-cream active:bg-roast transition-colors"
        >
          <Navigation className="h-4.5 w-4.5 text-wheat-soft" />
          <span className="text-[0.72rem] font-semibold">Itinéraire</span>
        </a>
        <Link
          href="/boutique"
          className="flex flex-col items-center justify-center gap-1 py-3 text-cocoa active:bg-linen transition-colors"
        >
          <Clock className="h-4.5 w-4.5 text-wheat" />
          <span className="text-[0.72rem] font-semibold">Horaires</span>
        </Link>
      </div>
    </div>
  );
}
