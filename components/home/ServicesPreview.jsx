"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { servicesIn } from "@/config/services";
import { images } from "@/config/images";

const groups = [
  {
    key: "dental",
    title: "Dental care",
    href: "/dental-care",
    intro: "Check-ups, answers and treatment planned at a pace that suits you.",
    image: images.dentalChair,
  },
  {
    key: "skin",
    title: "Skin care",
    href: "/skincare",
    intro: "Consultations and in-clinic treatments, chosen for your skin rather than a trend.",
    image: images.skinCare,
  },
];

export default function ServicesPreview() {
  const reduceMotion = useReducedMotion();

  const item = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 16 },
    show: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1], delay: [0, 0.07, 0.12, 0.16][index] ?? 0.18 },
    }),
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {groups.map((group) => {
        const list = servicesIn(group.key);
        return (
          <motion.article
            key={group.key}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-paper shadow-[var(--shadow-soft)]"
          >
            <Link href={group.href} className="lift group block">
              <div className="photo-frame aspect-[16/9]">
                <Image src={group.image.src} alt={group.image.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
              </div>
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="display-md">{group.title}</h3>
              <p className="mt-2 text-muted">{group.intro}</p>
              <ul className="mt-6 flex-1 divide-y divide-line border-y border-line">
                {list.map((service, index) => (
                  <motion.li key={service.slug} custom={index} variants={item}>
                    <Link
                      href={`${group.href}#${service.slug}`}
                      className="group flex items-start justify-between gap-6 py-4 transition-colors duration-200"
                    >
                      <span>
                        <span className="block font-semibold text-forest-deep">{service.name}</span>
                        <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{service.summary}</span>
                      </span>
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-forest transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link href={group.href} className="link-draw mt-6 self-start">
                Explore {group.title.toLowerCase()}
              </Link>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
