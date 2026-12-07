import { ArrowUpRight, Star } from "lucide-react";
import { business } from "@/config/business";

/**
 * Google rating summary. Reviews themselves are not copied onto the site:
 * visitors are sent to read them, in full and in context, on Google.
 */
export default function ReviewsSummary() {
  const { google } = business;

  return (
    <div className="grid items-end gap-10 rounded-[var(--radius-card)] bg-blush px-6 py-12 sm:px-10 md:py-16 lg:grid-cols-12 lg:px-14">
      <div className="lg:col-span-7">
        <h2 className="display-lg">What patients say, in their own words.</h2>
        <p className="lede mt-5">
          We would rather you read our reviews where they were written than see a few chosen here. They are on our
          Google listing, unedited.
        </p>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Topics often mentioned in reviews">
          {google.reviewThemes.map((theme) => (
            <li key={theme} className="rounded-full border border-forest/15 bg-white/60 px-3.5 py-1.5 text-[0.85rem] font-medium text-forest-deep">
              {theme}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5 lg:justify-self-end">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[5.5rem] leading-none text-forest-deep tabular">{google.rating.toFixed(1)}</span>
          <span role="img" className="flex gap-0.5 text-champagne-ink" aria-label={`${google.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={20} fill="currentColor" aria-hidden="true" />
            ))}
          </span>
        </div>
        <p className="mt-3 text-muted tabular">
          {google.reviewCount} reviews on Google, as of {google.ratingCheckedOn}.
        </p>
        <a href={google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
          Read reviews on Google <ArrowUpRight className="arrow-diag" size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
