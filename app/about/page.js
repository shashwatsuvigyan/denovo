import { ArrowUpRight } from "lucide-react";
import PageIntro from "@/components/ui/PageIntro";
import DoctorProfile from "@/components/doctor/DoctorProfile";
import AppointmentBand from "@/components/ui/AppointmentBand";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Dr. Nootan Singh & the Clinic",
  description:
    "Meet Dr. Nootan Singh, dental surgeon and clinical cosmetologist (BDS, MPH, PGDCC), and learn how DeNovo Dento & Skin Care in Gomti Nagar, Lucknow looks after patients.",
  path: "/about",
});

const approach = [
  {
    title: "We start with you",
    text: "What brought you in, what you've noticed, what you're hoping for. The examination comes after the conversation, not instead of it.",
  },
  {
    title: "We explain, then you decide",
    text: "You'll hear what we see and what the options are, including doing nothing for now. Treatment begins only when you agree to it.",
  },
  {
    title: "We're honest about limits",
    text: "Not every concern is ours to treat. When someone else is better placed to help, we'll tell you.",
  },
];

export default function AboutPage() {
  const { address, google } = business;

  return (
    <>
      <PageIntro
        title="A clinic for your smile and your skin."
        lede={`DeNovo Dento & Skin Care is a women-owned clinic in Gomti Nagar, Lucknow, led by ${business.doctor.name}. Dental care and skin care, in one place, with one doctor who knows your history.`}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <DoctorProfile variant="full" />
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="approach-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="approach-title" className="display-lg">
              How we care for patients.
            </h2>
          </div>
          <dl className="lg:col-span-8">
            {approach.map((item) => (
              <div key={item.title} className="grid gap-3 border-t border-forest/15 py-8 sm:grid-cols-[14rem_1fr] sm:gap-10">
                <dt className="font-display text-[1.7rem] leading-tight text-forest-deep">{item.title}</dt>
                <dd className="text-[1.05rem] leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-4" aria-labelledby="both-title">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <h2 id="both-title" className="sr-only">
            Dental and skin care philosophy
          </h2>
          <div className="rounded-[var(--radius-card)] bg-sage/70 p-8 sm:p-10">
            <h3 className="display-md">On dental care</h3>
            <p className="mt-4 leading-relaxed">
              Keeping your own teeth healthy for as long as possible is the goal. That means catching problems early,
              explaining them clearly, and choosing the least you need over the most we could do.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-blush p-8 sm:p-10">
            <h3 className="display-md">On skin care</h3>
            <p className="mt-4 leading-relaxed">
              Healthy skin rarely comes from one product or one session. We look at your skin as it is now, talk about
              what&rsquo;s realistic, and build a plan you can keep up.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="visit-title">
        <div className="wrap grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="visit-title" className="display-lg">
              The clinic.
            </h2>
            <p className="lede mt-5">
              You&rsquo;ll find us at {address.lines[0]}, {address.lines[1]}. Photographs of the clinic, shared by
              the clinic and by patients, are on our Google listing.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <a href={google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              See clinic photos on Google <ArrowUpRight className="arrow-diag" size={17} aria-hidden="true" />
            </a>
            <a href={google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get directions
            </a>
          </div>
        </div>
      </section>

      <AppointmentBand />
    </>
  );
}
