"use client";

import { business } from "@/config/business";

export default function Error({ reset }) {
  return (
    <section className="pt-40 pb-28">
      <div className="wrap max-w-2xl">
        <h1 className="display-lg">Something went wrong loading this page.</h1>
        <p className="lede mt-6">
          Please try again. If you were trying to book, you can always call the clinic on{" "}
          <a href={business.contact.phoneHref} className="link-draw tabular">{business.contact.phoneDisplay}</a>.
        </p>
        <button type="button" onClick={reset} className="btn btn-primary mt-9">Try again</button>
      </div>
    </section>
  );
}
