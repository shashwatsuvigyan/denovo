import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { business, navigation } from "@/config/business";
import { publishedServices } from "@/config/services";
import { photoCredit } from "@/config/images";
import Wordmark from "@/components/ui/Wordmark";

export default function Footer() {
  const { address, contact, doctor, google } = business;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-ivory/80">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Wordmark tone="light" />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed">
            {doctor.name}, {doctor.roles.join(" and ").toLowerCase()}. Dental and skin care under one roof in
            Gomti Nagar, Lucknow.
          </p>
          {business.social.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {business.social.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-ivory hover:underline" rel="noopener noreferrer" target="_blank">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ivory/60">Pages</h2>
          <ul className="mt-4 space-y-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ivory/60">Treatments</h2>
          <ul className="mt-4 space-y-1">
            {publishedServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/${service.category === "dental" ? "dental-care" : "skincare"}#${service.slug}`}
                  className="inline-flex min-h-10 items-center hover:text-ivory"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ivory/60">Visit</h2>
          <address className="mt-4 not-italic leading-relaxed">
            {address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a href={contact.phoneHref} className="mt-3 inline-flex min-h-10 items-center text-ivory tabular hover:underline">
            {contact.phoneDisplay}
          </a>
          <dl className="mt-2 space-y-1 text-[0.95rem]">
            {business.hours.map((slot) => (
              <div key={slot.days} className="flex justify-between gap-4">
                <dt>{slot.short}</dt>
                <dd className="tabular">{slot.label}</dd>
              </div>
            ))}
          </dl>
          <a
            href={google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-10 items-center gap-1.5 font-semibold text-ivory hover:underline"
          >
            Get directions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="wrap flex flex-col gap-4 py-6 text-[0.8rem] text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {business.name}. Information on this site is general and is not a substitute for a consultation.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link href="/privacy" className="inline-flex min-h-10 items-center hover:text-ivory">
              Privacy policy
            </Link>
            <Link href="/terms" className="inline-flex min-h-10 items-center hover:text-ivory">
              Terms
            </Link>
            <span>{photoCredit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
