import Link from "next/link";
import PageIntro from "@/components/ui/PageIntro";
import ServiceDetail from "@/components/services/ServiceDetail";
import Faq from "@/components/services/Faq";
import AppointmentBand from "@/components/ui/AppointmentBand";
import { servicesIn } from "@/config/services";
import { images } from "@/config/images";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dental Care in Gomti Nagar, Lucknow",
  description:
    "Dental consultations and check-ups in Gomti Nagar, Lucknow with Dr. Nootan Singh (BDS). Clear explanations, unhurried visits, open Monday to Saturday.",
  path: "/dental-care",
});

const habits = [
  {
    title: "Brush twice a day",
    text: "Two minutes, morning and night, with a fluoride toothpaste and a soft brush. Gentle, small circles do more than pressure.",
  },
  {
    title: "Clean between your teeth",
    text: "Floss or interdental brushes reach where a toothbrush can't. A little bleeding at first is common; if it continues, mention it at your visit.",
  },
  {
    title: "Watch how often, not just how much",
    text: "Frequent sugary snacks and drinks keep teeth under attack for longer than one sweet treat after a meal.",
  },
  {
    title: "Don't wait for pain",
    text: "Many dental problems are quiet early on. A regular check-up catches them while they're simpler to treat.",
  },
];

const faqs = [
  {
    question: "I'm anxious about the dentist. Can I just come in and talk first?",
    answer:
      "Yes. Tell us when you book that you're nervous. Your first visit can be a conversation and a look, with no treatment unless you decide you want it.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Any previous dental X-rays or reports you have, a list of medicines you take, and a note of any allergies. If you're pregnant or might be, please let us know.",
  },
  {
    question: "Do you offer a treatment that isn't listed here?",
    answer: `Please call ${business.contact.phoneDisplay} and ask. This page lists only what we've confirmed for the website so far, and we'll tell you honestly whether we can help or who to see instead.`,
  },
  {
    question: "Will I know the cost before treatment starts?",
    answer:
      "Ask at your consultation and you'll be told what the recommended treatment involves and what it will cost before anything begins.",
  },
];

export default function DentalCarePage() {
  const dentalServices = servicesIn("dental");

  return (
    <>
      <PageIntro
        title="Dental care that starts with a conversation."
        lede="Whether it's a routine check-up, a tooth that's been bothering you or a visit you've put off for a while, your appointment begins with time to talk and a careful look."
        image={images.dentalConsult}
      />

      <section className="pb-8" aria-label="Dental treatments">
        <div className="wrap">
          {dentalServices.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
          <p className="mt-2 max-w-2xl rounded-[var(--radius-soft)] bg-sage/60 p-6 leading-relaxed">
            Looking for something specific, such as cleaning, fillings or root canal treatment? Call{" "}
            <a href={business.contact.phoneHref} className="link-draw tabular">
              {business.contact.phoneDisplay}
            </a>{" "}
            to check what&rsquo;s available. We&rsquo;ll add treatments to this page as the clinic confirms them.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="habits-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="habits-title" className="display-lg">
              Looking after your teeth between visits.
            </h2>
            <p className="mt-5 text-muted">General guidance. Your dentist may suggest something different for you.</p>
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {habits.map((habit) => (
              <div key={habit.title} className="border-t border-forest/15 py-7">
                <dt className="font-display text-[1.6rem] leading-tight text-forest-deep">{habit.title}</dt>
                <dd className="mt-3 text-muted">{habit.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-labelledby="dental-faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="dental-faq-title" className="display-lg lg:col-span-4">
            Questions about dental visits.
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
            <p className="mt-8 text-sm text-muted">
              The information on this page is general and is not a diagnosis. Treatment suitability and results vary
              from person to person and are discussed at your consultation. In a dental emergency with severe
              swelling, fever or difficulty breathing or swallowing, go to the nearest hospital.{" "}
              <Link href="/contact" className="link-draw">
                Contact the clinic
              </Link>
            </p>
          </div>
        </div>
      </section>

      <AppointmentBand title="Ready for a check-up, or a second opinion?" />
    </>
  );
}
