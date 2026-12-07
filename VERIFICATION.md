# Information to confirm with the clinic

Research done 7 December 2026 from the clinic's Google Maps listing (primary) and the doctor's Eka Care profile. Everything published on the site traces back to one of those. All business facts live in `config/business.js` and `config/services.js`.

## Must confirm before launch

| Item | What the site shows now | Why it needs checking |
|---|---|---|
| Doctor's name spelling | **Dr. Nootan Singh** | The brief said "Nutan". Google Maps (including the clinic's own replies to reviews) and Eka Care both say "Nootan". |
| Qualifications | BDS (2015), MPH Community Medicine, Lucknow University (2017), PGDCC, University Medicine Greifswald (2021) | Taken from Eka Care, a third-party listing. Confirm titles, institutions and years. |
| Brand name styling | "DeNovo Dento & Skin Care" | Google lists "Denovo Dento Skin Care"; the brief wrote "DeNovo Dento & Skincare". Pick one official form. |
| Address | 5/238, near Ram Katha Park, Sector 5–6, Gomti Nagar, Lucknow 226010 | From Google Maps. Eka Care still lists Jyoti House, B-2/69, Vibhuti Khand (assumed to be an older address). The clinic's own review replies say "Gomti Nagar Extension". |
| Phone | +91 63920 44470 | From Google Maps. Confirm it's the right number for bookings. |
| Hours | Mon–Sat 11 am–8 pm, Sun 11 am–2 pm | From Google Maps. |
| Published treatments | Dental consultation; skin consultation; laser hair removal; keloid and raised scar care | Laser hair removal and keloid treatment are inferred from patient reviews. Confirm each, plus the descriptive copy. |
| Approach and philosophy copy | Home, About, service pages | Written for the clinic, not by it. The doctor should read and approve every sentence describing how she works. |

## Needed to complete the site

- **Logo** files (SVG preferred). The site uses a typographic wordmark and a "D" favicon as placeholders.
- **Doctor's portrait.** A monogram panel shows until `doctor.portrait` is set.
- **Clinic photographs** (reception, treatment rooms, exterior). All photographs now are Unsplash stand-ins and none shows the clinic. Replace them in `config/images.js`.
- **WhatsApp number**, if bookings are taken there (`NEXT_PUBLIC_WHATSAPP_NUMBER`). WhatsApp buttons stay hidden until it is set.
- **Booking delivery**: a Resend account or webhook (see `.env.example`). Until then the form directs people to call.
- **Domain** (`NEXT_PUBLIC_SITE_URL`).
- **Instagram / social links**, if any (`business.social`).
- **Years of experience**: listed as 3, 4 and 5 years on different parts of Eka Care, so none is published.
- **Languages spoken** (Eka Care lists English only).
- **Draft treatments** to switch on once confirmed (set `published: true` in `config/services.js`): teeth cleaning and scaling; fillings and root canal treatment; cosmetic dentistry; laser skin treatments; acne and pigmentation care; chemical peels. Each needs the full set of copy fields before publishing.
- **Privacy policy and terms**: drafts only. Have them reviewed (India's DPDP Act, 2023 applies).
- **Google rating**: shows 5.0 from 320 reviews, dated 7 December 2026. Update `google.rating`, `reviewCount` and `ratingCheckedOn` from time to time.

## Deliberately not on the site

- Individual review quotes: visitors are sent to read the reviews on Google instead.
- Any rating in structured data (Google ignores self-served ratings for local businesses).
- Prices, years of experience, awards, certifications beyond the three qualifications above.
