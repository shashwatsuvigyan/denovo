/**
 * Central business information for DeNovo Dento & Skin Care.
 *
 * Every published fact below carries a `source` note. Anything the clinic has
 * not yet confirmed is either `null` (and therefore not rendered anywhere) or
 * listed in VERIFICATION.md. Edit this one file to update details site-wide.
 *
 * Research date: 7 December 2026.
 */

export const business = {
  // Google Maps listing name is "Denovo Dento Skin Care"; the brand brief
  // writes "DeNovo Dento & Skincare". The brief's styling is used for display.
  name: "DeNovo Dento & Skin Care",
  shortName: "DeNovo",
  legalName: "Denovo Dento Skin Care", // as written on Google Maps
  localName: "देनोवो डेंटो स्किन केयर", // Google Maps
  tagline: "Dental and skin care in Gomti Nagar, Lucknow",

  // Production domain. Leave null until a domain is bought; canonical URLs and
  // absolute Open Graph URLs switch on automatically once NEXT_PUBLIC_SITE_URL
  // (or this value) is set.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || null,

  doctor: {
    // Spelled "Nootan" on Google Maps (in the clinic's own replies to
    // reviews) and on Eka Care. The brief spelled it "Nutan". Confirm.
    name: "Dr. Nootan Singh",
    shortName: "Dr. Singh",
    roles: ["Dental surgeon", "Clinical cosmetologist"], // Eka Care profile
    // Source: Eka Care doctor profile (eka.care), cross-checked against the
    // clinic name. Clinic to confirm before launch (see VERIFICATION.md).
    qualifications: [
      { title: "BDS", detail: "Bachelor of Dental Surgery", year: 2015 },
      { title: "MPH", detail: "Master of Public Health (Community Medicine), Lucknow University", year: 2017 },
      { title: "PGDCC", detail: "Post-graduate diploma in clinical cosmetology, University Medicine Greifswald", year: 2021 },
    ],
    // Years of experience are listed inconsistently online (3, 4 and 5 years),
    // so none is published.
    yearsOfExperience: null,
    languages: null, // Eka lists English; Hindi is likely but unconfirmed.
    // Add "/images/dr-nootan-singh.jpg" to /public/images once a portrait is supplied.
    portrait: null,
  },

  contact: {
    // Google Maps listing: "063920 44470"
    phoneDisplay: "+91 63920 44470",
    phoneHref: "tel:+916392044470",
    // WhatsApp number is NOT verified. Set to digits with country code,
    // e.g. "916392044470", once the clinic confirms it takes WhatsApp bookings.
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
    email: null, // not listed publicly
  },

  address: {
    // Google Maps listing (primary source). An older Eka Care profile lists
    // "Jyoti House, B-2/69, Vibhuti Khand" — treated as superseded.
    streetAddress: "5/238, near Ram Katha Park, Sector 5–6, Gomti Nagar",
    locality: "Lucknow",
    region: "Uttar Pradesh",
    postalCode: "226010",
    country: "IN",
    lines: ["5/238, near Ram Katha Park", "Sector 5–6, Gomti Nagar", "Lucknow, Uttar Pradesh 226010"],
    plusCode: "R2R6+MP Lucknow",
    geo: { lat: 26.8416784, lng: 81.0118634 },
  },

  // Google Maps listing, read 7 Dec 2026. 24-hour times for schema.
  hours: [
    { days: "Monday – Saturday", short: "Mon – Sat", opens: "11:00", closes: "20:00", label: "11 am – 8 pm" },
    { days: "Sunday", short: "Sun", opens: "11:00", closes: "14:00", label: "11 am – 2 pm" },
  ],
  hoursSchema: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "20:00" },
    { dayOfWeek: ["Sunday"], opens: "11:00", closes: "14:00" },
  ],

  google: {
    mapsUrl: "https://maps.app.goo.gl/f4DzdBkksCaSPKAS8",
    reviewsUrl: "https://maps.app.goo.gl/f4DzdBkksCaSPKAS8",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Denovo+Dento+Skin+Care%2C+Gomti+Nagar%2C+Lucknow",
    embedUrl: "https://www.google.com/maps?q=Denovo+Dento+Skin+Care,+Gomti+Nagar,+Lucknow&ll=26.8416784,81.0118634&z=16&output=embed",
    category: "Dental clinic",
    // Snapshot of the public listing. Update the date whenever the numbers change.
    rating: 5.0,
    reviewCount: 320,
    ratingCheckedOn: "7 December 2026",
    // Topics Google lists as frequently mentioned in reviews (not quotes).
    reviewThemes: ["Cooperative staff", "Polite doctor", "Well-equipped clinic", "Laser treatment", "Laser hair removal"],
    womenOwned: true, // "Identifies as women-owned" on the listing
  },

  // Only verified profiles. Add e.g. { label: "Instagram", href: "https://instagram.com/..." }.
  social: [],
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About the Doctor", href: "/about" },
  { label: "Dental Care", href: "/dental-care" },
  { label: "Skin Care", href: "/skincare" },
  { label: "Patient Experience", href: "/#patient-experience" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message = "") {
  if (!business.contact.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${business.contact.whatsapp}${text}`;
}
