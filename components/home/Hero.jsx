import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Star } from "lucide-react";
import { business } from "@/config/business";
import { images } from "@/config/images";

/**
 * Home hero. Server-rendered; the entrance is pure CSS (.enter) so the first
 * screen needs no JavaScript to appear.
 */
export default function Hero() {
  const { google } = business;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:min-h-[min(100svh,58rem)] lg:pb-20 lg:pt-36">
      {/* Soft light washes behind the composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage: "linear-gradient(to bottom, black 75%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent)",
          background:
            "radial-gradient(60rem 36rem at 88% 18%, rgb(241 228 226 / 0.9), transparent 60%), radial-gradient(44rem 30rem at 8% 92%, rgb(220 231 223 / 0.85), transparent 62%)",
        }}
      />

      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="enter text-[0.95rem] font-medium text-muted" style={{ "--delay": "0ms" }}>
            Dental &amp; skin clinic · Gomti Nagar, Lucknow
          </p>
          <h1 className="enter display-xl mt-5" style={{ "--delay": "60ms" }}>
            Your smile.
            <br />
            Your skin.
            <br />
            <span className="italic text-forest">Your confidence.</span>
          </h1>
          <p className="enter lede mt-7" style={{ "--delay": "140ms" }}>
            Thoughtful dental and skin care, designed around you. A more personal way to feel comfortable,
            confident and cared for, with {business.doctor.name}.
          </p>
          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--delay": "220ms" }}>
            <Link href="/contact#book" className="btn btn-primary">
              Book your appointment <ArrowRight className="arrow" size={17} aria-hidden="true" />
            </Link>
            <Link href="#services" className="btn btn-secondary">
              Explore our services
            </Link>
          </div>
        </div>

        <div className="enter relative lg:col-span-6" style={{ "--delay": "120ms" }}>
          {/* A single drawn arc frames the portrait. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 640"
            className="hero-arc pointer-events-none absolute -inset-6 -z-0 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] sm:block"
            fill="none"
          >
            <path
              d="M40 600 C 20 300, 160 40, 330 30 S 590 210, 570 420"
              stroke="#c9ad86"
              strokeWidth="1.25"
              strokeLinecap="round"
              pathLength="1"
            />
          </svg>

          <div className="photo-frame relative ml-auto aspect-[4/5] w-full max-w-[34rem] rounded-[2.5rem] shadow-[var(--shadow-lift)] sm:rounded-[3rem]">
            <Image
              src={images.heroSmile.src}
              alt={images.heroSmile.alt}
              fill
              priority
              sizes="(min-width: 1024px) 540px, 92vw"
              className="object-cover object-[60%_center]"
            />
          </div>

          <div className="glass absolute -bottom-6 left-0 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-4 sm:bottom-10 sm:px-5 sm:py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory">
              <Star size={17} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-2xl text-forest-deep tabular">{google.rating.toFixed(1)} on Google</span>
              <span className="block text-[0.8rem] text-muted tabular">From {google.reviewCount} patient reviews</span>
            </span>
          </div>

          <div className="glass absolute -top-5 right-3 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex md:right-6">
            <Clock size={18} className="text-forest" aria-hidden="true" />
            <span className="text-[0.85rem] leading-tight text-ink tabular">
              <span className="block font-semibold text-forest-deep">Open 7 days</span>
              {business.hours.map((slot) => `${slot.short} ${slot.label}`).join(" · ")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
