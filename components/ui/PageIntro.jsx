import Image from "next/image";

/** Opening block for inner pages: heading, lede and an optional photograph. */
export default function PageIntro({ title, lede, image, tone = "sage", children }) {
  const wash =
    tone === "blush"
      ? "radial-gradient(52rem 30rem at 85% 10%, rgb(241 228 226 / 0.95), transparent 62%)"
      : "radial-gradient(52rem 30rem at 85% 10%, rgb(220 231 223 / 0.9), transparent 62%)";

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 md:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: wash }} />
      <div className={`wrap grid items-end gap-10 ${image ? "lg:grid-cols-12" : ""}`}>
        <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
          <h1 className="enter display-xl" style={{ "--delay": "0ms" }}>
            {title}
          </h1>
          {lede && (
            <p className="enter lede mt-6" style={{ "--delay": "80ms" }}>
              {lede}
            </p>
          )}
          {children && (
            <div className="enter mt-8" style={{ "--delay": "140ms" }}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="enter lg:col-span-5" style={{ "--delay": "100ms" }}>
            <div className="photo-frame aspect-[4/3] rounded-[var(--radius-card)] shadow-[var(--shadow-soft)] lg:aspect-[4/5]">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 460px, 92vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
