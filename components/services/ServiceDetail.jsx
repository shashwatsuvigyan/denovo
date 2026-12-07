import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const parts = [
  ["whatIs", "What it is"],
  ["whoFor", "Who it may help"],
  ["consultation", "At your consultation"],
  ["expect", "What to expect"],
  ["aftercare", "Aftercare"],
];

/** One treatment, laid out as an editorial spread. Alternates sides by index. */
export default function ServiceDetail({ service, index }) {
  const flipped = index % 2 === 1;

  return (
    <article id={service.slug} className="scroll-mt-28 border-t border-line py-14 first:border-none md:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-5 ${flipped ? "lg:order-2" : ""}`}>
          <div className="lg:sticky lg:top-28">
            <h2 className="display-md">{service.name}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{service.summary}</p>
            <div className="photo-frame mt-8 aspect-[4/3] rounded-[var(--radius-card)]">
              <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 440px, 92vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className={`lg:col-span-7 ${flipped ? "lg:order-1" : ""}`}>
          <dl className="space-y-8">
            {parts
              .filter(([key]) => service[key])
              .map(([key, label]) => (
                <div key={key}>
                  <dt className="font-display text-[1.45rem] text-forest-deep">{label}</dt>
                  <dd className="mt-2 max-w-[62ch] leading-relaxed">{service[key]}</dd>
                </div>
              ))}
            {!service.aftercare && (
              <div>
                <dt className="font-display text-[1.45rem] text-forest-deep">Aftercare</dt>
                <dd className="mt-2 max-w-[62ch] leading-relaxed">
                  You&rsquo;ll be given aftercare advice specific to you and your treatment before you leave. If
                  anything feels unexpected afterwards, call the clinic.
                </dd>
              </div>
            )}
          </dl>
          <Link
            href={`/contact?service=${encodeURIComponent(service.name)}#book`}
            className="btn btn-primary mt-10"
          >
            Request an appointment <ArrowRight className="arrow" size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
