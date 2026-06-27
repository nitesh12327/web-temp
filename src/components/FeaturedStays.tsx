"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Heart, Star } from "@phosphor-icons/react";
import { useState } from "react";

const STAYS = [
  {
    name: "Casa das Pedras",
    location: "Comporta, Portugal",
    blurb:
      "A whitewashed farmhouse set between umbrella pines and rice paddies, fifteen minutes from the Atlantic.",
    image: "https://picsum.photos/seed/serenova-casa-comporta-pines/900/1100",
    price: "From 380",
    nights: 4,
    rating: 4.9,
    tag: "Members pick"
  },
  {
    name: "Hotel Aéra",
    location: "Patagonia, Chile",
    blurb:
      "Six timber cabins perched above a glacial lake. Wood-fired sauna, slow food, no cell service.",
    image: "https://picsum.photos/seed/serenova-aera-patagonia-cabin/900/1100",
    price: "From 520",
    nights: 5,
    rating: 4.8,
    tag: "New"
  },
  {
    name: "Villa Maristella",
    location: "Procida, Italy",
    blurb:
      "A 19th-century villa on a pastel harbor. Lemon terraces, a private skiff, and a chef who knew your grandmother.",
    image: "https://picsum.photos/seed/serenova-villa-maristella-procida/900/1100",
    price: "From 410",
    nights: 3,
    rating: 4.9,
    tag: "Limited"
  },
  {
    name: "Ryokan Suzunone",
    location: "Kyoto, Japan",
    blurb:
      "A 200-year-old ryokan in the Higashiyama district. Tatami suites, kaiseki dinners, and a moss garden.",
    image: "https://picsum.photos/seed/serenova-ryokan-suzunone-kyoto/900/1100",
    price: "From 690",
    nights: 4,
    rating: 5.0,
    tag: "Editor's pick"
  }
];

export default function FeaturedStays() {
  const reduce = useReducedMotion();
  const [saved, setSaved] = useState<Set<number>>(new Set([0]));

  return (
    <section id="stays" className="relative py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-4">
              The summer collection
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-6xl leading-[1.02] max-w-3xl">
              Forty-eight places to <em>actually</em> slow down.
            </h2>
          </div>
          <a
            href="#all-stays"
            className="magnetic inline-flex items-center gap-2 text-sm group"
          >
            View all 48 stays
            <ArrowUpRight
              size={16}
              weight="bold"
              className="transition-transform group-hover:rotate-45"
            />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAYS.map((s, i) => (
            <motion.article
              key={s.name}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[color:var(--sand)]">
                <img
                  src={s.image}
                  alt={`${s.name}, ${s.location}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Tag */}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--background)]/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.18em]">
                  {s.tag}
                </span>

                {/* Save */}
                <button
                  aria-label={`Save ${s.name}`}
                  onClick={() =>
                    setSaved((prev) => {
                      const next = new Set(prev);
                      next.has(i) ? next.delete(i) : next.add(i);
                      return next;
                    })
                  }
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[color:var(--background)]/90 backdrop-blur grid place-items-center hover:scale-110 transition-transform"
                >
                  <Heart
                    size={14}
                    weight={saved.has(i) ? "fill" : "regular"}
                    className={saved.has(i) ? "text-[color:var(--accent)]" : ""}
                  />
                </button>

                {/* Hover overlay cta */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <span className="text-[color:var(--background)] text-xs uppercase tracking-[0.18em]">
                    View stay
                  </span>
                  <span className="h-8 w-8 rounded-full bg-[color:var(--background)] grid place-items-center">
                    <ArrowUpRight size={14} weight="bold" />
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl tracking-tightest leading-none">
                    {s.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-mono">
                    <Star size={12} weight="fill" className="text-[color:var(--accent)]" />
                    {s.rating}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[color:var(--muted)]">{s.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)] line-clamp-2">
                  {s.blurb}
                </p>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-lg tracking-tightest">
                    {s.price} EUR
                  </span>
                  <span className="text-xs text-[color:var(--muted)]">
                    / night, {s.nights}+ nights
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
