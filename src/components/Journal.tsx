"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

const POSTS = [
  {
    kicker: "Field notes",
    title: "Why we still book hotels by phone at midnight",
    author: "Mira Sotomayor",
    read: "6 min",
    image: "https://picsum.photos/seed/serenova-journal-phone-midnight/900/700",
    big: true
  },
  {
    kicker: "Itinerary",
    title: "Eleven days in the Aegean without an itinerary",
    author: "Tomás Levine",
    read: "9 min",
    image: "https://picsum.photos/seed/serenova-journal-aegean-boat/900/700",
    big: false
  },
  {
    kicker: "Conversation",
    title: "The chef who quit Paris to cook for fifty guests a year",
    author: "Aïda Bertrand",
    read: "12 min",
    image: "https://picsum.photos/seed/serenova-journal-paris-chef/900/700",
    big: false
  }
];

export default function Journal() {
  const reduce = useReducedMotion();
  return (
    <section id="journal" className="py-24 lg:py-32 bg-[color:var(--sand)]/40 dark:bg-white/[0.02]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-4">
              The journal
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-6xl leading-[1.02] max-w-3xl">
              Slow reading for slow travelers.
            </h2>
          </div>
          <a
            href="#all-journal"
            className="magnetic inline-flex items-center gap-2 text-sm group"
          >
            Read every dispatch
            <ArrowUpRight
              size={16}
              weight="bold"
              className="transition-transform group-hover:rotate-45"
            />
          </a>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Big card */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 lg:row-span-2 group"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[640px] overflow-hidden rounded-2xl">
              <img
                src={POSTS[0].image}
                alt={POSTS[0].title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="relative h-full p-8 lg:p-12 flex flex-col justify-end text-[color:var(--background)]">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--background)]/80 mb-3">
                  {POSTS[0].kicker} · {POSTS[0].read}
                </div>
                <h3 className="font-display tracking-tightest text-3xl md:text-5xl lg:text-6xl leading-[1.02] max-w-2xl">
                  {POSTS[0].title}
                </h3>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm">{POSTS[0].author}</span>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em]">
                    Read
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      className="transition-transform group-hover:rotate-45"
                    />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {POSTS.slice(1).map((p, i) => (
            <motion.article
              key={p.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: 0.1 + i * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </div>
              <div className="mt-5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-2">
                  {p.kicker} · {p.read}
                </div>
                <h3 className="font-display text-2xl md:text-3xl tracking-tightest leading-[1.1]">
                  {p.title}
                </h3>
                <div className="mt-3 flex items-center justify-between text-sm text-[color:var(--muted)]">
                  <span>{p.author}</span>
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    className="transition-transform group-hover:rotate-45"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
