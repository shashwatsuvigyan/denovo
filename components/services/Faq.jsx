import { ChevronDown } from "lucide-react";

/** Native <details> FAQ: accessible, works without JavaScript, nothing to hydrate. */
export default function Faq({ items }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="faq group">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left">
            <span className="font-display text-[1.35rem] leading-snug text-forest-deep sm:text-[1.5rem]">{item.question}</span>
            <ChevronDown className="chev shrink-0 text-forest" size={20} aria-hidden="true" />
          </summary>
          <p className="max-w-[64ch] pb-6 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
