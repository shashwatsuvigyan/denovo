import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms for using the DeNovo Dento & Skin Care website.",
  path: "/terms",
});

// DRAFT: review with a legal adviser before launch. Not legal advice.
export default function TermsPage() {
  return (
    <article className="pt-36 pb-24">
      <div className="wrap prose-clinic">
        <h1 className="display-lg">Terms of use</h1>
        <p className="mt-4 text-sm text-muted">Draft, last updated December 2026.</p>

        <h2 className="display-md mt-12">General information, not medical advice</h2>
        <p className="mt-4">
          The content on this website explains our services in general terms. It is not a diagnosis or a
          substitute for a consultation. Whether a treatment is suitable for you, and what results you might expect,
          can only be discussed after an examination.
        </p>

        <h2 className="display-md mt-10">Appointment requests</h2>
        <p className="mt-4">
          Sending the form on this website requests an appointment. It does not book one. An appointment is
          confirmed only when {business.name} contacts you and agrees a time with you.
        </p>

        <h2 className="display-md mt-10">Emergencies</h2>
        <p className="mt-4">
          This website is not monitored for emergencies. If you need urgent medical help, call 112 or go to the
          nearest hospital.
        </p>

        <h2 className="display-md mt-10">Photographs</h2>
        <p className="mt-4">
          Some photographs on this website are illustrative and do not show the clinic, its staff or its patients.
        </p>

        <h2 className="display-md mt-10">Changes</h2>
        <p className="mt-4">We may update these terms. The date above shows when they last changed.</p>
      </div>
    </article>
  );
}
