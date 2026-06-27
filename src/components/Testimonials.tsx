"use client";

import { motion, useReducedMotion } from "motion/react";

const QUOTES = [
  {
    quote:
      "We booked a Serenova stay for our anniversary and never touched a screen again. The host knew our train time before we did.",
    name: "Aïda Bertrand",
    role: "Travels with her partner",
    stay: "Hotel Aéra, Patagonia"
  },
  {
    quote:
      "Three nights in Comporta turned into twelve. The booking took ninety seconds. The cancellation took one tap, no questions.",
    name: "Naoki Yamashita",
    role: "Editor, Slow Press",
    stay: "Casa das Pedras"
  },
  {
    quote:
      "It's the only booking site where I feel like the algorithm is on my side. Less, but better, is exactly the point.",
    name: "Rosalind Ekong",
    role: "Member since 2024",
    stay: "Ryokan Suzunone"
  }
];

export default function Testimonials() {
  const reduce = useReducedMotion();
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-4">
              Member dispatches
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-[5rem] leading-[0.98]">
              What people say after the trip.
            </h2>
            <p className="mt-6 text-[color:var(--muted)] max-w-md">
              Unedited, attributed, and recently booked. We do not edit
              testimonials and we do not pay for them.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-4">
            {QUOTES.map((q, i) => (
              <motion.figure
                key={q.name}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-10 p-6 lg:p-8 rounded-2xl border border-black/5 dark:border-white/10 hover:bg-[color:var(--sand)]/40 dark:hover:bg-white/[0.03] transition-colors"
              >
                <span className="font-display text-6xl text-[color:var(--accent)] leading-none">
                  &ldquo;
                </span>
                <div>
                  <blockquote className="font-display text-2xl md:text-3xl tracking-tightest leading-[1.15] max-w-2xl">
                    {q.quote}
                  </blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="font-medium">{q.name}</span>
                    <span className="text-[color:var(--muted)]">{q.role}</span>
                    <span className="text-[color:var(--accent)] font-mono text-[11px] uppercase tracking-[0.18em]">
                      {q.stay}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
