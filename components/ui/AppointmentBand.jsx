import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { business, whatsappLink } from "@/config/business";

export default function AppointmentBand({
  title = "Your journey towards confident smiles and healthier skin starts here.",
}) {
  const { contact } = business;
  const whatsapp = whatsappLink("Hello, I'd like to book an appointment at DeNovo.");

  return (
    <section className="py-16 md:py-24" aria-labelledby="appointment-band-title">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-forest px-6 py-14 text-ivory sm:px-10 md:py-20 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(40rem 24rem at 100% 0%, rgb(201 173 134 / 0.28), transparent 60%)" }}
          />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 id="appointment-band-title" className="display-lg !text-ivory">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-ivory/80">
                Open Monday to Saturday {business.hours[0].label}, and Sunday {business.hours[1].label}. The clinic
                will call you back to confirm a time.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link href="/contact#book" className="btn btn-light">
                Book your consultation <ArrowRight className="arrow" size={17} aria-hidden="true" />
              </Link>
              <a href={contact.phoneHref} className="btn btn-ghost-light tabular">
                <Phone size={17} aria-hidden="true" /> {contact.phoneDisplay}
              </a>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                  Message on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
