"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const steps = [
  {
    title: "Book a consultation",
    text: "Call the clinic or send a request through this website. Tell us roughly what it's about, so enough time is set aside for you.",
  },
  {
    title: "Discuss your concerns",
    text: "You talk, we listen. What you've noticed, how long it has been there, what you've already tried, and what worries you about treatment.",
  },
  {
    title: "Understand your options",
    text: "After an examination, you'll hear what we see in plain language, the choices available, and what each one involves. Ask about cost before anything begins.",
  },
  {
    title: "Receive personalised care",
    text: "Treatment starts only when you're ready and have agreed to it. You can pause to ask questions at any point.",
  },
  {
    title: "Follow up when needed",
    text: "Some treatments need a review or a series of visits. We'll plan those with you, and you're welcome to call if anything feels off.",
  },
];

/**
 * The page's one scroll-linked moment: a line that fills as the reader moves
 * through the five steps. Under reduced motion the line is simply full.
 */
export default function PatientJourney() {
  const container = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <ol ref={container} className="relative">
      <span aria-hidden="true" className="absolute left-[1.1rem] top-2 bottom-2 w-px bg-forest/15 sm:left-[1.35rem]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduceMotion ? 1 : progress }}
        className="absolute left-[1.1rem] top-2 bottom-2 w-px origin-top bg-forest sm:left-[1.35rem]"
      />
      {steps.map((step, index) => (
        <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-5 pb-10 last:pb-0 sm:grid-cols-[2.75rem_1fr] sm:gap-8">
          <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-forest/20 bg-ivory font-display text-lg text-forest-deep tabular sm:h-11 sm:w-11 sm:text-xl">
            {index + 1}
          </span>
          <div className="pt-1 sm:pt-1.5">
            <h3 className="font-display text-[1.6rem] sm:text-[1.9rem]">{step.title}</h3>
            <p className="mt-2 max-w-xl text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
