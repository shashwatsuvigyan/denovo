import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";

/**
 * Doctor profile, used on the home page (compact) and the About page (full).
 * Shows only qualifications listed in config/business.js. Until a real
 * portrait is supplied, a monogram panel stands in — never a stock person.
 */
export default function DoctorProfile({ variant = "compact", headingLevel = "h2" }) {
  const { doctor } = business;
  const Heading = headingLevel;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-sage">
          {doctor.portrait ? (
            <Image src={doctor.portrait} alt={`Portrait of ${doctor.name}`} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover" />
          ) : (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ background: "radial-gradient(28rem 22rem at 30% 20%, #f1e4e2, transparent 70%), #dce7df" }}
            >
              <span aria-hidden="true" className="font-display text-[9rem] italic leading-none text-forest/80">
                NS
              </span>
              <span className="mt-4 text-sm font-medium text-forest-deep/70">Portrait coming soon</span>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-7">
        <Heading className="display-lg">Meet {doctor.name}.</Heading>
        <p className="mt-3 text-lg font-medium text-champagne-ink">{doctor.roles.join(" · ")}</p>

        <div className="prose-clinic mt-7 text-[1.05rem] leading-relaxed">
          <p>
            {doctor.name} trained first as a dentist and later in clinical cosmetology, which is why DeNovo offers
            dental and skin care side by side: one clinic, and one doctor who knows your history, for both your
            teeth and your skin.
          </p>
          {variant === "full" && (
            <p>
              She also holds a master&rsquo;s in public health, in community medicine. At DeNovo that shows up in a
              simple habit: explaining what is happening and why, so the decision about treatment is genuinely
              yours.
            </p>
          )}
        </div>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-soft)] border border-line bg-line sm:grid-cols-3">
          {doctor.qualifications.map((item) => (
            <div key={item.title} className="bg-paper p-5">
              <dt className="font-display text-[1.75rem] leading-none text-forest-deep">{item.title}</dt>
              <dd className="mt-2 text-[0.88rem] leading-snug text-muted">
                {item.detail}
                <span className="tabular">, {item.year}</span>
              </dd>
            </div>
          ))}
        </dl>

        {variant === "compact" && (
          <Link href="/about" className="link-draw mt-8 inline-block">
            More about {doctor.shortName} and the clinic
          </Link>
        )}
      </div>
    </div>
  );
}
