import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="pt-40 pb-28">
      <div className="wrap max-w-2xl">
        <h1 className="display-xl">This page has moved, or never existed.</h1>
        <p className="lede mt-6">Let&rsquo;s get you somewhere useful.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">Back to the home page</Link>
          <Link href="/contact" className="btn btn-secondary">Contact the clinic</Link>
        </div>
      </div>
    </section>
  );
}
