"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import BookingWidget from "./BookingWidget";
import { ArrowUpRight, Play } from "@phosphor-icons/react";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const overlay = useTransform(scrollYProgress, [0, 1], [0.1, 0.55]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] overflow-hidden pt-24 lg:pt-28"
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: imageY, scale: imageScale }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://picsum.photos/seed/serenova-hero-amalfi-coast/1920/1280')"
          }}
        />
        <motion.div
          className="absolute inset-0 bg-[color:var(--background)]"
          style={{ opacity: overlay }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[color:var(--background)] to-transparent" />
      </motion.div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 lg:pt-20 pb-20">
        <motion.div
          style={{ y: textY }}
          className="grid lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <div className="overflow-hidden">
              <motion.p
                initial={reduce ? false : { y: 30 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-5 inline-flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[color:var(--accent)]" />
                Summer 2026 collection
              </motion.p>
            </div>

            <h1 className="font-display tracking-tightest text-[clamp(2.5rem,8vw,7rem)] leading-[0.95]">
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Hotels for
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block italic"
                  initial={reduce ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  the unhurried
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block text-[color:var(--accent)]"
                  initial={reduce ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  traveler.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-[color:var(--muted)]"
            >
              Forty-eight handpicked stays across the Mediterranean, the
              foothills of the Andes, and the quiet corners of the Pacific.
              Book direct. Skip the algorithm.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#stays"
                className="magnetic group inline-flex items-center gap-2 rounded-full bg-[color:var(--foreground)] text-[color:var(--background)] pl-6 pr-2 py-2 text-xs uppercase tracking-[0.18em]"
              >
                Explore stays
                <span className="h-8 w-8 rounded-full bg-[color:var(--accent)] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={14} weight="bold" />
                </span>
              </a>
              <button className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em]">
                <span className="h-9 w-9 rounded-full border border-[color:var(--foreground)]/30 grid place-items-center group-hover:border-[color:var(--accent)] transition-colors">
                  <Play size={10} weight="fill" className="ml-0.5" />
                </span>
                Watch the film, 1:42
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="lg:col-span-4 hidden lg:flex flex-col gap-6 text-right"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
              <div>Now showing</div>
              <div className="mt-2 text-2xl font-display tracking-tightest not-italic text-[color:var(--foreground)]">
                Casa das Pedras
              </div>
              <div className="mt-1 text-sm">Comporta, Portugal</div>
              <div className="mt-1 text-sm">From 380 EUR / night</div>
            </div>

            <div className="ml-auto aspect-[4/5] w-48 rounded-2xl overflow-hidden">
              <img
                src="https://picsum.photos/seed/serenova-side-casa-comporta/480/600"
                alt="Casa das Pedras, Comporta"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Booking widget */}
        <div className="mt-16 lg:mt-24">
          <BookingWidget />
        </div>

        {/* Trust strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-[color:var(--muted)]"
        >
          {[
            ["48", "Curated hotels"],
            ["1:1", "Personal host"],
            ["0", "Booking fees"],
            ["72h", "Free cancellation"]
          ].map(([k, v]) => (
            <div key={v} className="border-l border-black/10 dark:border-white/10 pl-4">
              <div className="font-display text-2xl tracking-tightest text-[color:var(--foreground)]">
                {k}
              </div>
              <div className="mt-1 uppercase tracking-[0.16em] text-[10px]">{v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}