"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

const EXPERIENCES = [
  {
    name: "Forage, cook, repeat",
    place: "Lofoten, Norway",
    duration: "3 days",
    image: "https://picsum.photos/seed/serenova-lofoten-foraging/900/700",
    span: "lg:col-span-2 lg:row-span-2"
  },
  {
    name: "Sail the Cyclades at dawn",
    place: "Folegandros, Greece",
    duration: "5 days",
    image: "https://picsum.photos/seed/serenova-folegandros-sail-dawn/900/700",
    span: ""
  },
  {
    name: "Tea ceremony in a hidden machiya",
    place: "Kyoto, Japan",
    duration: "Half day",
    image: "https://picsum.photos/seed/serenova-kyoto-machiya-tea/900/700",
    span: ""
  },
  {
    name: "A week with the shepherds",
    place: "Provence, France",
    duration: "7 days",
    image: "https://picsum.photos/seed/serenova-provence-shepherds-week/900/700",
    span: ""
  },
  {
    name: "Midnight sun, slow boats",
    place: "Faroe Islands",
    duration: "6 days",
    image: "https://picsum.photos/seed/serenova-faroe-midnight-boat/900/700",
    span: "lg:col-span-2"
  }
];

export default function Experiences() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const yLeft = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const yRight = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);

  return (
    <section
      id="experiences"
      ref={ref}
      className="relative py-24 lg:py-32 bg-[color:var(--foreground)] text-[color:var(--background)] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--background)]/60 mb-4">
              Beyond the room key
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-6xl leading-[1.02]">
              Experiences designed <em>around</em> the place.
            </h2>
          </div>
          <p className="lg:col-span-5 lg:pt-6 text-[color:var(--background)]/70 leading-relaxed">
            Every Serenova stay comes with a private host on the ground. Tell
            them what kind of morning you want, and they build the day from
            there. Forage, sail, cook, or simply stay in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[260px]">
          {EXPERIENCES.map((e, i) => {
            const y = i % 2 === 0 ? yLeft : yRight;
            return (
              <motion.div
                key={e.name}
                style={{ y: reduce ? 0 : y }}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={`group relative overflow-hidden rounded-2xl ${e.span}`}
              >
                <img
                  src={e.image}
                  alt={`${e.name}, ${e.place}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="relative h-full p-6 flex flex-col justify-end">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--background)]/80 mb-2">
                    {e.place} · {e.duration}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl tracking-tightest leading-[1.05] max-w-md">
                    {e.name}
                  </h3>

                  <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[color:var(--background)]/90 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    Build my version
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      className="transition-transform group-hover:rotate-45"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
