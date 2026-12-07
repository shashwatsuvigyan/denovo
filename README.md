# DeNovo Dento & Skin Care — website

Website for DeNovo Dento & Skin Care, Gomti Nagar, Lucknow. Built with Next.js 16 (App Router), React 19, plain JavaScript, Tailwind CSS v4, Motion for React and Lucide icons.

**Before launch, read [VERIFICATION.md](VERIFICATION.md).** It lists every fact the clinic still needs to confirm and every asset still to supply.

## Run it

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Where things live

```
app/                    Routes: / about dental-care skincare contact privacy terms
  api/appointment/      POST endpoint for appointment requests
  layout.js             Fonts, header, footer, clinic structured data
  globals.css           Design tokens (@theme), buttons, glass, fields, motion
  sitemap.js robots.js opengraph-image.js icon.svg not-found.js error.js
components/
  layout/               Navbar (client), Footer
  home/                 Hero, ServicesPreview, PatientJourney
  doctor/               DoctorProfile (home + about)
  services/             ServiceDetail, Faq
  forms/                AppointmentForm (client)
  ui/                   PageIntro, AppointmentBand, ReviewsSummary, Wordmark
config/
  business.js           Name, doctor, address, phone, hours, Google listing — edit here
  services.js           Treatments; only `published: true` ones appear
  images.js             Photography (stand-ins until the clinic's own arrive)
lib/
  validation.js         Form rules shared by the browser and the server
  seo.js                Page metadata + schema.org builder
```

To change any clinic detail, edit `config/business.js`; every page reads from it. To add a treatment, add it to `config/services.js` with all copy fields and `published: true`.

## Appointment requests

The form never books anything. It sends a *request* and tells the patient the clinic will call to confirm.

Delivery, configured with environment variables (see `.env.example`):

- **Email via Resend**: `RESEND_API_KEY`, `APPOINTMENT_TO_EMAIL`, `APPOINTMENT_FROM_EMAIL`
- **Webhook**: `APPOINTMENT_WEBHOOK_URL`, which receives JSON (`name, phone, email, date, service, contactMethod, message, receivedAt`). A Google Apps Script web app that appends to a Sheet works well and is free.

With neither set, the API answers `503 not_configured` and the form shows call / WhatsApp / copy-details options instead.

Protection: validation in both browser and server (same rules), a hidden honeypot field, a minimum fill time, an 8 KB body limit and a per-instance rate limit (5 requests per 10 minutes per IP). No medical history is requested. Secrets are read only on the server.

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Production URL. Enables canonical URLs, absolute OG URLs and sitemap URLs. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | public | Digits with country code. WhatsApp buttons hidden while empty. |
| `RESEND_API_KEY` | server | Resend API key. |
| `APPOINTMENT_TO_EMAIL` | server | Clinic inbox(es), comma-separated. |
| `APPOINTMENT_FROM_EMAIL` | server | Sender on a Resend-verified domain. |
| `APPOINTMENT_WEBHOOK_URL` | server | Optional JSON webhook. |

## Deploy

**Vercel (simplest):** push the folder to a GitHub repository, import it at vercel.com, add the environment variables, deploy. Then add the domain in Vercel and set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.

**Any Node host (Render, Railway, a VPS):** `npm ci && npm run build`, then `npm start` (set `PORT` if needed) behind HTTPS.

After going live:

1. Add the website URL to the Google Business Profile ("Add website" is empty on the listing).
2. Submit `https://yourdomain/sitemap.xml` in Google Search Console.
3. Send a test appointment request and confirm it arrives.

## Photography

Photos are served from Unsplash as stand-ins (free licence, credited in the footer). None of them shows the clinic, staff or patients. Replace them by putting files in `public/images/` and updating `config/images.js`. The doctor portrait goes in `business.doctor.portrait`.

## Design notes

- **Palette:** warm ivory ground, deep forest as the brand colour, sage and blush as quiet section tints, champagne for small accents only (a darker champagne, `#7b5f3a`, is used wherever it's text, for contrast). No pink-salon look.
- **Type:** Cormorant Garamond for display (italic for emphasis, never gradient text), Manrope for reading. Self-hosted through Fontsource, so no request to Google Fonts.
- **Glass:** used where it does a job: the header once you scroll, the two notes on the hero photo, the booking panel and the mobile menu. Solid fallback where `backdrop-filter` isn't supported.
- **Motion:** custom ease-out curves, 160–300 ms for UI, a press scale of 0.97 on buttons, hover effects only on devices that hover. The hero enters once with CSS (no JavaScript needed). One scroll-linked moment: the patient-journey line. Service rows stagger in once. Everything respects `prefers-reduced-motion`.
- **Accessibility:** skip link, visible focus rings, labelled fields with errors tied to each field, focus moved to the first error, 44 px touch targets, native `<details>` FAQs. axe-core finds no WCAG A/AA violations on any page.
