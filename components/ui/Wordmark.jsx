/**
 * Typographic wordmark. A placeholder for the clinic's real logo: swap this
 * for an <Image> of the logo file once it is supplied.
 */
export default function Wordmark({ tone = "dark" }) {
  const main = tone === "light" ? "text-ivory" : "text-forest-deep";
  const sub = tone === "light" ? "text-ivory/70" : "text-champagne-ink";
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.6rem] font-semibold tracking-[-0.01em] ${main}`}>
        De<span className="italic font-medium">Novo</span>
      </span>
      <span className={`mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${sub}`}>
        Dento &amp; Skin Care
      </span>
    </span>
  );
}
