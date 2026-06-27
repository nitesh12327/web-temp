"use client";

import { ArrowUpRight } from "@phosphor-icons/react";

const COLS = [
  {
    title: "Stay",
    items: [
      "All hotels",
      "Summer 2026",
      "Last minute",
      "Gift cards",
      "Travel agents"
    ]
  },
  {
    title: "Membership",
    items: ["Why join", "Card benefits", "Supper clubs", "Member journal", "FAQs"]
  },
  {
    title: "The company",
    items: ["About", "Curators", "Press", "Careers", "Contact"]
  }
];

export default function Footer() {
  return (
    <footer
      id="book"
      className="relative bg-[color:var(--foreground)] text-[color:var(--background)] pt-24 pb-10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 pb-16 border-b border-[color:var(--background)]/10">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--background)]/60 mb-4">
              Start planning
            </p>
            <h2 className="font-display tracking-tightest text-4xl md:text-5xl lg:text-6xl leading-[1.02]">
              Tell us where you want to wake up.
            </h2>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 flex flex-col sm:flex-row items-stretch gap-3 max-w-xl"
            >
              <label className="sr-only" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@home.com"
                className="flex-1 rounded-full bg-transparent border border-[color:var(--background)]/25 px-5 py-3 text-sm placeholder:text-[color:var(--background)]/40 focus:border-[color:var(--accent)] outline-none transition-colors"
              />
              <button className="magnetic inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] text-[color:var(--background)] px-6 py-3 text-xs uppercase tracking-[0.18em]">
                Send me three picks
                <ArrowUpRight size={14} weight="bold" />
              </button>
            </form>
            <p className="mt-3 text-xs text-[color:var(--background)]/50 max-w-md">
              We will reply within 24 hours with three handpicked stays for
              your dates. No newsletters, no funnels.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--background)]/60 mb-4">
                  {col.title}
                </div>
                <ul className="grid gap-2.5 text-sm">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="inline-flex items-center gap-1.5 hover:text-[color:var(--accent)] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
              <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.2" />
              <path
                d="M5 13.5C7.5 11 14.5 11 17 13.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="11" cy="7.5" r="1.6" fill="currentColor" />
            </svg>
            <span className="font-display text-lg tracking-tightest">
              Serenova
            </span>
            <span className="ml-3 text-[11px] uppercase tracking-[0.22em] text-[color:var(--background)]/50">
              Hotels for the unhurried
            </span>
          </div>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-[color:var(--background)]/60">
            <a href="#" className="hover:text-[color:var(--accent)]">
              Privacy
            </a>
            <a href="#" className="hover:text-[color:var(--accent)]">
              Terms
            </a>
            <a href="#" className="hover:text-[color:var(--accent)]">
              Accessibility
            </a>
            <span className="font-mono">2026, Lisbon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
