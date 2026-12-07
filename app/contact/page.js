import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import PageIntro from "@/components/ui/PageIntro";
import AppointmentForm from "@/components/forms/AppointmentForm";
import { business, whatsappLink } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Appointments",
  description:
    "Book a dental or skin appointment at DeNovo Dento & Skin Care, 5/238 near Ram Katha Park, Gomti Nagar, Lucknow. Call +91 63920 44470. Open Mon–Sat 11 am – 8 pm, Sun 11 am – 2 pm.",
  path: "/contact",
});

export default function ContactPage() {
  const { address, contact, google } = business;
  const whatsapp = whatsappLink("Hello, I'd like to book an appointment at DeNovo.");

  return (
    <>
      <PageIntro
        title="Book a visit, or just ask a question."
        lede="Call during opening hours, or send a request below and the clinic will get back to you to confirm a time."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={contact.phoneHref} className="btn btn-primary tabular">
            <Phone size={17} aria-hidden="true" /> Call {contact.phoneDisplay}
          </a>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp the clinic
            </a>
          )}
        </div>
      </PageIntro>

      <section className="pb-20 md:pb-28">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Visit details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="divide-y divide-line rounded-[var(--radius-card)] bg-paper p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <div className="flex gap-4 pb-6">
                <MapPin className="mt-1 shrink-0 text-forest" size={20} aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold leading-normal tracking-normal text-forest-deep">Address</h2>
                  <div className="mt-1 leading-relaxed">
                    <address className="not-italic">
                      {address.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                    <a href={google.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-draw mt-2 inline-flex items-center gap-1">
                      Get directions <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 py-6">
                <Phone className="mt-1 shrink-0 text-forest" size={20} aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold leading-normal tracking-normal text-forest-deep">Phone</h2>
                  <div className="mt-1">
                    <a href={contact.phoneHref} className="link-draw tabular">{contact.phoneDisplay}</a>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-6">
                <Clock className="mt-1 shrink-0 text-forest" size={20} aria-hidden="true" />
                <div className="flex-1">
                  <h2 className="font-sans text-base font-semibold leading-normal tracking-normal text-forest-deep">Opening hours</h2>
                  <div className="mt-1">
                    <table className="w-full text-left tabular">
                      <tbody>
                        {business.hours.map((slot) => (
                          <tr key={slot.days}>
                            <th scope="row" className="py-0.5 pr-4 font-normal">{slot.days}</th>
                            <td className="py-0.5">{slot.label}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-card)] bg-sage shadow-[var(--shadow-soft)]">
              <iframe
                title="Map showing DeNovo Dento & Skin Care in Gomti Nagar, Lucknow"
                src={google.embedUrl}
                className="block aspect-[4/3] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Appointment request */}
          <div id="book" className="glass scroll-mt-28 rounded-[var(--radius-card)] p-6 sm:p-10 lg:col-span-7">
            <h2 className="display-md">Request an appointment</h2>
            <p className="mb-8 mt-3 max-w-lg text-muted">
              Choose a date that suits you. The clinic will call to confirm the time, or to suggest another day if
              that one is full.
            </p>
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  );
}
