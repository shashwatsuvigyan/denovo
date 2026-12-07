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
  title: "Skin Care, Laser Hair Removal & Keloid Care in Lucknow",
  description:
    "Skin consultations, laser hair removal and keloid and scar care in Gomti Nagar, Lucknow with Dr. Nootan Singh, clinical cosmetologist (PGDCC).",
  path: "/skincare",
});

const prepare = [
  "A list, or photos, of the products you use on your skin now.",
  "Any medicines or supplements you take, including creams from other doctors.",
  "Photos of the concern on a bad day, if it comes and goes.",
  "Your questions. Write them down so none get forgotten.",
];

const faqs = [
  {
    question: "Can every skin concern be treated at the clinic?",
    answer:
      "No, and we'll say so. Some concerns are best handled by a dermatologist or another specialist. If that's the case for you, we'll explain why and suggest where to go.",
  },
  {
    question: "Is laser hair removal suitable for my skin tone?",
    answer:
      "It depends on your skin, your hair and your medical history, which is exactly what the consultation is for. A test patch may be suggested before a full session.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "It varies with the treatment and the person. You'll be given a realistic estimate at your consultation, and progress is reviewed as you go.",
  },
  {
    question: "Should I stop my current skincare before the appointment?",
    answer:
      "Don't stop anything prescribed by another doctor without asking them. For everything else, keep to your usual routine and bring the list. If a treatment needs you to pause a product, you'll be told in advance.",
  },
];

export default function SkincarePage() {
  const skinServices = servicesIn("skin");

  return (
    <>
      <PageIntro
        tone="blush"
        title={
          <>
            Skin care that starts with <span className="italic">your</span> skin.
          </>
        }
        lede="Not a trend, not a package. A consultation to understand what you're seeing, then a plan that suits your skin, your routine and your expectations."
        image={images.skinConsult}
      />

      <section className="pb-12" aria-labelledby="skin-philosophy-title">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="skin-philosophy-title" className="display-md lg:col-span-4">
            How we approach skin.
          </h2>
          <div className="prose-clinic text-[1.075rem] leading-[1.8] lg:col-span-8">
            <p>
              Skin changes with age, hormones, season, stress and the products we put on it. A good plan takes all
              of that into account, which is why every skin treatment at DeNovo begins with a consultation rather
              than a menu.
            </p>
            <p>
              {business.doctor.name} trained in clinical cosmetology after dentistry. She will tell you what she
              thinks is realistic, what it involves, and when a concern is better seen by someone else.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blush/40 pb-8" aria-label="Skin treatments">
        <div className="wrap">
          {skinServices.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="prepare-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="prepare-title" className="display-lg">
              Getting the most from your skin consultation.
            </h2>
          </div>
          <ul className="space-y-4 lg:col-span-7">
            {prepare.map((item) => (
              <li key={item} className="flex gap-4 border-b border-line pb-4 text-[1.05rem]">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-labelledby="skin-faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="skin-faq-title" className="display-lg lg:col-span-4">
            Questions about skin treatments.
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
            <p className="mt-8 text-sm text-muted">
              The information on this page is general and is not a diagnosis. Not every skin concern can be treated
              at the clinic, and results vary from person to person. If a mole or patch of skin is changing,
              bleeding or not healing, see a doctor promptly.{" "}
              <Link href="/contact" className="link-draw">
                Contact the clinic
              </Link>
            </p>
          </div>
        </div>
      </section>

      <AppointmentBand title="Have a skin concern you'd like looked at?" />
    </>
  );
}
