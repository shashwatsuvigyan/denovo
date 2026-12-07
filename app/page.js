import Image from "next/image";
import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import PatientJourney from "@/components/home/PatientJourney";
import DoctorProfile from "@/components/doctor/DoctorProfile";
import ReviewsSummary from "@/components/ui/ReviewsSummary";
import AppointmentBand from "@/components/ui/AppointmentBand";
import { images } from "@/config/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    description:
      "DeNovo Dento & Skin Care: dental check-ups, skin consultations, laser hair removal and keloid care in Gomti Nagar, Lucknow, with Dr. Nootan Singh.",
    path: "/",
  }),
  title: { absolute: "DeNovo Dento & Skin Care | Dentist & Skin Clinic in Gomti Nagar, Lucknow" },
};

const principles = [
  {
    title: "Time to listen",
    text: "Your first visit is a conversation before it is an examination. Bring your questions, even the ones that feel small.",
  },
  {
    title: "Plain explanations",
    text: "You hear what we see and what the options are, in words that make sense, so you can decide with confidence.",
  },
  {
    title: "Comfort, considered",
    text: "Tell us if you're nervous. We'll go at your pace, explain each step before it happens, and stop whenever you ask.",
  },
  {
    title: "Teeth and skin, one clinic",
    text: "One place, one doctor who knows your history, for your dental and your skin care. A women-owned practice in Gomti Nagar.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Brand introduction */}
      <section className="py-20 md:py-28" aria-labelledby="intro-title">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 id="intro-title" className="display-lg">
              Care that begins with <span className="italic">understanding</span> you.
            </h2>
            <div className="photo-frame mt-10 hidden aspect-[5/4] rounded-[var(--radius-card)] lg:block">
              <Image src={images.dentalStill.src} alt={images.dentalStill.alt} fill sizes="560px" className="object-cover" />
            </div>
          </div>
          <div className="prose-clinic text-[1.075rem] leading-[1.8] lg:col-span-6 lg:pt-3">
            <p>
              DeNovo Dento &amp; Skin Care is a small clinic in Gomti Nagar, Lucknow, where dental and skin care are
              looked after in one place, by one doctor.
            </p>
            <p>
              Most people don&rsquo;t walk into a clinic feeling their best. Something hurts, or has been bothering
              them for a while, or they have been putting off a visit they know they need. We keep that in mind. You
              will be listened to properly, examined carefully and told plainly what we find.
            </p>
            <p>
              Nothing is rushed and nothing is started without your agreement. Whether you are here for a check-up,
              a skin concern or a treatment you have been thinking about for months, the aim is the same: that you
              leave understanding your options and feeling more at ease than when you arrived.
            </p>
            <p className="font-display text-[1.6rem] italic leading-snug text-forest">
              Built around women&rsquo;s care, and welcoming to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section id="services" className="bg-sage/45 py-20 md:py-28" aria-labelledby="services-title">
        <div className="wrap">
          <div className="max-w-2xl">
            <h2 id="services-title" className="display-lg">
              Dental and skin care, under one roof.
            </h2>
            <p className="lede mt-5">
              Every treatment begins with a consultation. If something you&rsquo;re looking for isn&rsquo;t listed,
              call and ask: we&rsquo;ll tell you honestly whether we can help.
            </p>
          </div>
          <div className="mt-12">
            <ServicesPreview />
          </div>
        </div>
      </section>

      {/* Why DeNovo */}
      <section className="py-20 md:py-28" aria-labelledby="why-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="why-title" className="display-lg lg:col-span-4">
            Why patients choose DeNovo.
          </h2>
          <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-forest/15 py-7">
                <dt className="font-display text-[1.75rem] leading-tight text-forest-deep">{item.title}</dt>
                <dd className="mt-3 text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Doctor */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <DoctorProfile />
        </div>
      </section>

      {/* Patient experience */}
      <section id="patient-experience" className="py-20 md:py-28" aria-labelledby="journey-title">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="journey-title" className="display-lg">
                Your visit, step by step.
              </h2>
              <p className="lede mt-5">
                Knowing what happens next makes a clinic visit easier. Here is what to expect, from the first call
                to any follow-up.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PatientJourney />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="pb-4" aria-label="Patient reviews">
        <div className="wrap">
          <ReviewsSummary />
        </div>
      </section>

      <AppointmentBand />
    </>
  );
}
