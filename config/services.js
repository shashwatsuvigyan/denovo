/**
 * Treatments shown on the site.
 *
 * `published: true`  — offered according to a public source (noted in `source`).
 * `published: false` — a candidate from the brief. NOT rendered anywhere until
 *                       the clinic confirms it and flips the flag.
 *
 * Aftercare text is deliberately general: specific aftercare must come from
 * the doctor. Add `aftercare` only once the clinic approves the wording.
 */

import { images } from "./images";

export const services = [
  // ───────────────────────────── Dental ─────────────────────────────
  {
    slug: "dental-consultation",
    category: "dental",
    published: true,
    source: "Google Maps category 'Dental clinic'; doctor holds a BDS (Eka Care).",
    name: "Dental consultation and check‑up",
    summary:
      "An unhurried look at your teeth and gums, with time to talk through anything that has been bothering you.",
    image: images.dentalConsult,
    whatIs:
      "A visit to understand the state of your mouth: teeth, gums, bite and any area that hurts or feels different. It is the starting point for every dental treatment at the clinic.",
    whoFor:
      "Anyone due for a check-up, anyone with tooth pain, sensitivity, bleeding gums or a broken filling, and anyone who has been putting off the dentist and would like a gentle restart.",
    consultation:
      "Dr. Singh asks about your concerns and dental history, then examines your teeth and gums. If something needs a closer look, she will explain why and what the next step would be.",
    expect:
      "You leave knowing what is healthy, what needs attention, and what your options are. Ask about cost at any point. Nothing is started without your agreement, and you can ask as many questions as you need.",
  },
  {
    slug: "teeth-cleaning-scaling",
    category: "dental",
    published: false,
    source: "Candidate from brief. Awaiting clinic confirmation.",
    name: "Teeth cleaning and scaling",
    summary: "Removal of hardened deposits that brushing alone cannot reach.",
    image: images.dentalChair,
  },
  {
    slug: "fillings-root-canal",
    category: "dental",
    published: false,
    source: "Eka Care lists a certificate course in endodontics. Awaiting clinic confirmation.",
    name: "Fillings and root canal treatment",
    summary: "Treatment for decay and infected teeth, aimed at keeping your natural tooth.",
    image: images.dentalStill,
  },
  {
    slug: "cosmetic-dentistry",
    category: "dental",
    published: false,
    source: "Candidate from brief. Awaiting clinic confirmation.",
    name: "Cosmetic dentistry and smile enhancement",
    summary: "Whitening, reshaping and other ways to change how your smile looks.",
    image: images.heroSmile,
  },

  // ───────────────────────────── Skin ─────────────────────────────
  {
    slug: "skin-consultation",
    category: "skin",
    published: true,
    source: "Doctor holds a PGDCC in clinical cosmetology (Eka Care); clinic name.",
    name: "Skin consultation and assessment",
    summary:
      "A careful conversation about your skin: what you are noticing, what you have tried, and what might help.",
    image: images.skinConsult,
    whatIs:
      "A consultation focused on one or more skin concerns. Dr. Singh examines the area, asks about your routine and history, and explains what she sees.",
    whoFor:
      "Anyone with a skin concern they would like a professional opinion on, or anyone considering an in-clinic treatment who wants to know whether it suits them first.",
    consultation:
      "Bring a list of the products you use and any medicines you take. You will be asked how long the concern has been there and what makes it better or worse.",
    expect:
      "A clear explanation and a suggested plan, which may be home care, an in-clinic treatment, or a referral if your concern needs a different specialist.",
  },
  {
    slug: "laser-hair-removal",
    category: "skin",
    published: true,
    source: "Google Maps reviews name laser hair removal as a frequent topic.",
    name: "Laser hair removal",
    summary:
      "Gradual reduction of unwanted hair, planned around your skin and hair type over a series of sessions.",
    image: images.skinLaser,
    whatIs:
      "A treatment that uses laser light to reduce hair growth in a chosen area. It is done over several sessions spaced weeks apart, because hair grows in cycles.",
    whoFor:
      "People who want longer-lasting hair reduction than shaving or waxing gives. Whether it is suitable depends on your skin, your hair and your medical history, which is why it starts with a consultation.",
    consultation:
      "Dr. Singh checks the area, asks about medicines, recent sun exposure and skin conditions, and may do a small test patch before the first full session.",
    expect:
      "Sessions are usually short. You will be told how many sessions to plan for, how to prepare beforehand and how to look after your skin afterwards. Results vary from person to person.",
  },
  {
    slug: "keloid-scar-care",
    category: "skin",
    published: true,
    source: "Google Maps review describes keloid treatment with injections at the clinic.",
    name: "Keloid and raised scar care",
    summary:
      "Assessment and in-clinic treatment for keloids and thick, raised scars that feel itchy, tight or noticeable.",
    image: images.skinCare,
    whatIs:
      "Keloids are scars that grow beyond the original wound. Treatment aims to flatten and soften them and ease discomfort. Injections given in clinic are one common approach.",
    whoFor:
      "Anyone with a keloid or raised scar that bothers them, whether from surgery, piercing, acne or an injury.",
    consultation:
      "The scar is examined and its history discussed: when it appeared, whether it has grown, and any treatment you have had before.",
    expect:
      "Treatment usually takes more than one visit, with progress reviewed each time. Keloids can return, so follow-up visits are part of the plan.",
  },
  {
    slug: "laser-skin-treatments",
    category: "skin",
    published: false,
    source: "Reviews mention 'laser treatment' without naming the concern. Awaiting confirmation of which treatments.",
    name: "Laser skin treatments",
    summary: "Laser-based treatments for specific skin concerns.",
    image: images.skinLaser,
  },
  {
    slug: "acne-pigmentation",
    category: "skin",
    published: false,
    source: "Candidate from brief. Awaiting clinic confirmation.",
    name: "Acne and pigmentation care",
    summary: "Plans for breakouts, marks and uneven tone.",
    image: images.skinCare,
  },
  {
    slug: "chemical-peels",
    category: "skin",
    published: false,
    source: "Candidate from brief. Awaiting clinic confirmation.",
    name: "Chemical peels",
    summary: "Controlled exfoliation for texture and tone.",
    image: images.skinFacial,
  },
];

export const publishedServices = services.filter((service) => service.published);

export function servicesIn(category) {
  return publishedServices.filter((service) => service.category === category);
}

/** Options for the appointment form: published services plus a general choice. */
export const serviceOptions = [
  ...publishedServices.map((service) => service.name),
  "Not sure yet — I'd like advice",
];
