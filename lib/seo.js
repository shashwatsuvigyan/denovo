import { business } from "@/config/business";

/** Per-page metadata with canonical + Open Graph URLs once a domain is set. */
export function pageMetadata({ title, description, path = "/" }) {
  const url = business.siteUrl ? new URL(path, business.siteUrl).toString() : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: title ? `${title} | ${business.name}` : business.name,
      description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** schema.org data built only from verified fields in config/business.js. */
export function clinicSchema() {
  const { address, contact, doctor, google } = business;
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness"],
    name: business.name,
    alternateName: [business.legalName, business.localName],
    description:
      "Dental and skin care clinic in Gomti Nagar, Lucknow, led by Dr. Nootan Singh, dental surgeon and clinical cosmetologist.",
    telephone: contact.phoneDisplay.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: address.geo.lat, longitude: address.geo.lng },
    hasMap: google.mapsUrl,
    openingHoursSpecification: business.hoursSchema.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.dayOfWeek,
      opens: slot.opens,
      closes: slot.closes,
    })),
    employee: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: doctor.roles.join(" and "),
    },
    areaServed: { "@type": "City", name: "Lucknow" },
    sameAs: [google.mapsUrl, ...business.social.map((item) => item.href)],
  };
  if (business.siteUrl) schema.url = business.siteUrl;
  return schema;
}
