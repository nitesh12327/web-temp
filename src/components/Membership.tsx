"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";

const PERKS = [
  "Member rates up to 15 percent off the public price",
  "One personal host per stay, available around the clock",
  "Late checkout subject to availability, no questions",
  "Two upgrades per year, including mid-stay room changes",
  "Invitations to our off-the-record supper clubs"
];

export default function Membership() {
  const reduce = useReducedMotion();
  return (
    <section id="membership" className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)] mb-4">
              Serenova membership
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-[6.5rem] leading-[0.95]">
              Pay once a year.
              <br />
              <em className="text-[color:var(--accent)] not-italic font-display">
                Travel like you mean it.
              </em>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[color:var(--muted)]">
              240 EUR a year, refundable after the first stay. The card pays
              for itself in two nights, and then keeps paying back in the
              small, unhurried ways.
            </p>

            <motion.ul
              initial={reduce ? false : "hidden"
              }
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06 } }
              }}
              className="mt-10 grid gap-3 max-w-xl"
            >
              {PERKS.map((p) => (
                <motion.li
                  key={p}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 h-5 w-5 rounded-full bg-[color:var(--accent)] text-[color:var(--background)] grid place-items-center shrink-0">
                    <Check size={11} weight="bold" />
                  </span>
                  <span className="leading-relaxed">{p}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#join"
                className="magnetic inline-flex items-center gap-2 rounded-full bg-[color:var(--foreground)] text-[color:var(--background)] pl-6 pr-2 py-2 text-xs uppercase tracking-[0.18em]"
              >
                Join Serenova
                <span className="h-8 w-8 rounded-full bg-[color:var(--accent)] grid place-items-center">
                  <ArrowUpRight size={14} weight="bold" />
                </span>
              </a>
              <a
                href="#how-it-works"
                className="text-sm underline-offset-4 hover:underline"
              >
                How the card works
              </a>
            </div>
          </div>

          {/* Card preview */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[1.586/1] rounded-2xl overflow-hidden bg-gradient-to-br from-[#0F1115] via-[#1F2229] to-[#3A4A3F] p-8 text-[color:var(--background)] shadow-2xl">
              <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "url('https://picsum.photos/seed/serenova-card-noise/800/600')",
                    backgroundSize: "cover"
                  }}
                />
              </div>
              <div className="relative h-full flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] opacity-70">
                      Serenova member
                    </div>
                    <div className="mt-1 font-display text-xl tracking-tightest">
                      Aïda Bertrand
                    </div>
                  </div>
                  <svg width="34" height="34" viewBox="0 0 22 22" fill="none" aria-hidden>
                    <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.2" />
                    <path
                      d="M5 13.5C7.5 11 14.5 11 17 13.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <circle cx="11" cy="7.5" r="1.6" fill="currentColor" />
                  </svg>
                </div>

                <div>
                  <div className="font-mono text-base tracking-[0.2em]">
                    4242  1117  3080  0099
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] opacity-70">
                    <span>Member since Mar 2024</span>
                    <span>Stays 7 · Nights 38</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3 text-xs text-[color:var(--muted)]">
              <span className="font-mono">01 / 04</span>
              <span>
                Real members, real card. The number is masked because the card
                is mocked for this preview.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
