import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How DeNovo Dento & Skin Care handles the information you send through this website.",
  path: "/privacy",
});

// DRAFT: review with a legal adviser before launch (India's Digital Personal
// Data Protection Act, 2023 applies). Not legal advice.
export default function PrivacyPage() {
  const { contact } = business;
  return (
    <article className="pt-36 pb-24">
      <div className="wrap prose-clinic">
        <h1 className="display-lg">Privacy policy</h1>
        <p className="mt-4 text-sm text-muted">Draft, last updated December 2026.</p>

        <h2 className="display-md mt-12">What we collect</h2>
        <p className="mt-4">
          When you send an appointment request, we receive the details you enter: your name, phone number, email
          address if you give one, preferred date, the treatment you are interested in, how you would like to be
          contacted and any note you add. We do not ask for medical records through this website, and we ask you not
          to include detailed health information in the form.
        </p>

        <h2 className="display-md mt-10">How we use it</h2>
        <p className="mt-4">
          Only to contact you about your appointment request. We do not sell your information or use it for
          advertising.
        </p>

        <h2 className="display-md mt-10">Where it goes</h2>
        <p className="mt-4">
          Requests are delivered to the clinic through an email or messaging service set up for that purpose. The map
          on our contact page is provided by Google, and Google may set cookies when it loads. This website does not
          use analytics or advertising cookies.
        </p>

        <h2 className="display-md mt-10">How long we keep it</h2>
        <p className="mt-4">
          Appointment requests are kept only as long as needed to arrange your visit, unless they become part of your
          clinical record.
        </p>

        <h2 className="display-md mt-10">Your choices</h2>
        <p className="mt-4">
          You can ask to see, correct or delete the information you sent us by calling{" "}
          <a href={contact.phoneHref} className="link-draw tabular">{contact.phoneDisplay}</a>.
        </p>
      </div>
    </article>
  );
}
