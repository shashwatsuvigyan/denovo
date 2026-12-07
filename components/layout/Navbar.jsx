"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { business, navigation } from "@/config/business";
import Wordmark from "@/components/ui/Wordmark";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll and handle Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        data-scrolled={scrolled || open}
        className="group relative mx-auto flex max-w-[76rem] items-center justify-between gap-4 rounded-full py-2.5 pl-5 pr-2.5 transition-[padding] duration-300 ease-[var(--ease-out)] data-[scrolled=true]:py-1.5"
      >
        {/* Glass layer fades in once the page scrolls, so the hero stays clean at the top. */}
        <span
          aria-hidden="true"
          className="glass pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-data-[scrolled=true]:opacity-100"
        />

        <Link href="/" className="relative z-10 shrink-0 rounded-md" aria-label={`${business.name}, home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="relative z-10 hidden xl:block">
          <ul className="flex items-center gap-1">
            {navigation.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-full px-3.5 py-2 text-[0.9rem] font-medium text-ink/80 transition-colors duration-200 hover:bg-white/70 hover:text-forest-deep aria-[current=page]:bg-white/80 aria-[current=page]:text-forest-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <Link href="/contact#book" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">
            Book an appointment
          </Link>
          <a
            href={business.contact.phoneHref}
            className="btn btn-secondary !min-h-11 !w-11 !p-0 sm:hidden"
            aria-label={`Call the clinic on ${business.contact.phoneDisplay}`}
          >
            <Phone size={18} aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn btn-secondary !min-h-11 !w-11 !p-0 xl:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.32, 0.72, 0, 1] } }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8, transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] } }}
            className="glass fixed inset-x-3 top-[4.75rem] bottom-3 overflow-y-auto rounded-[var(--radius-card)] p-6 sm:inset-x-5 xl:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.04 + index * 0.035, duration: 0.3, ease: [0.23, 1, 0.32, 1] } }}
                    className="border-b border-forest/10 last:border-none"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex min-h-14 items-center font-display text-[1.75rem] leading-none text-forest-deep aria-[current=page]:italic"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 grid gap-3">
              <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Book an appointment
              </Link>
              <a href={business.contact.phoneHref} className="btn btn-secondary w-full">
                <Phone size={17} aria-hidden="true" /> Call {business.contact.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">
              {business.hours.map((slot) => `${slot.short} ${slot.label}`).join(" · ")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
