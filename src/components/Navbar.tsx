"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { CaretDown, Globe, User } from "@phosphor-icons/react";

const NAV = [
  { label: "Stays", href: "#stays" },
  { label: "Experiences", href: "#experiences" },
  { label: "Journal", href: "#journal" },
  { label: "Membership", href: "#membership" }
];

export default function Navbar() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[color:var(--background)]/80 border-b border-black/5 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <SerenovaMark />
          <span className="font-display text-xl tracking-tightest leading-none">
            Serenova
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm tracking-tight hover:text-[color:var(--accent)] transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            aria-label="Switch region"
            className="hidden sm:flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] hover:text-[color:var(--accent)] transition-colors"
          >
            <Globe size={14} weight="regular" />
            EN, USD
            <CaretDown size={10} weight="bold" />
          </button>
          <button
            aria-label="Account"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 hover:border-[color:var(--accent)] transition-colors"
          >
            <User size={14} weight="regular" />
          </button>
          <a
            href="#book"
            className="magnetic inline-flex items-center gap-2 rounded-full bg-[color:var(--foreground)] text-[color:var(--background)] px-4 py-2 text-xs uppercase tracking-[0.16em] hover:bg-[color:var(--accent)] transition-colors duration-300"
          >
            Reserve
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden h-9 w-9 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`block h-px w-5 bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-black/5 dark:border-white/10"
          >
            <ul className="px-6 py-6 grid gap-4">
              {NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block text-2xl font-display tracking-tightest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function SerenovaMark() {
  return (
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
  );
}