import { BAKERY, SITE_URL } from "@/data/bakery";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: BAKERY.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/pains-miches-bio.jpg`,
    logo: `${SITE_URL}/images/logo-gueguen.jpg`,
    telephone: "+33298819065",
    email: BAKERY.email,
    priceRange: "€",
    servesCuisine: ["Boulangerie artisanale", "Pâtisserie", "Spécialités bretonnes", "Traiteur"],
    address: {
      "@type": "PostalAddress",
      streetAddress: BAKERY.street,
      postalCode: BAKERY.postalCode,
      addressLocality: BAKERY.city,
      addressRegion: BAKERY.region,
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BAKERY.lat,
      longitude: BAKERY.lng,
    },
    hasMap: BAKERY.googleMapsUrl,
    sameAs: [BAKERY.facebookUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      reviewCount: BAKERY.reviewCount,
      bestRating: "5",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Thursday", "Saturday"],
        opens: "07:00",
        closes: "13:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Thursday", "Saturday"],
        opens: "15:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Wednesday", "Friday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "07:00",
        closes: "13:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
