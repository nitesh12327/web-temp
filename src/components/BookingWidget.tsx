"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  CalendarBlank,
  MapPin,
  Users,
  MagnifyingGlass,
  Plus,
  Minus
} from "@phosphor-icons/react";

type FieldKey = "destination" | "checkin" | "checkout" | "guests";

export default function BookingWidget() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<FieldKey | null>("destination");
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });

  const fields: {
    key: FieldKey;
    label: string;
    value: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: "destination",
      label: "Where to",
      value: "Lisbon, Portugal",
      icon: <MapPin size={16} weight="regular" />
    },
    {
      key: "checkin",
      label: "Arrival",
      value: "Sat, Jul 12",
      icon: <CalendarBlank size={16} weight="regular" />
    },
    {
      key: "checkout",
      label: "Departure",
      value: "Tue, Jul 16",
      icon: <CalendarBlank size={16} weight="regular" />
    },
    {
      key: "guests",
      label: "Guests",
      value: `${guests.adults + guests.children} guests, ${guests.rooms} room`,
      icon: <Users size={16} weight="regular" />
    }
  ];

  return (
    <motion.div
      initial={reduce ? false : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Tabs */}
      <div className="flex items-center gap-1 mb-3 text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
        {["Stays", "Homes", "Experiences", "Flights"].map((t, i) => (
          <button
            key={t}
            className={`px-3 py-2 rounded-full transition-colors ${
              i === 0
                ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                : "hover:text-[color:var(--foreground)]"
            }`}
          >
            {t}
          </button>
        ))}
        <span className="ml-auto text-[10px] hidden md:inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
          Member rate applied
        </span>
      </div>

      {/* The widget */}
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1.2fr_auto] gap-px bg-black/10 dark:bg-white/15 rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 backdrop-blur-xl bg-[color:var(--background)]/70">
        {fields.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            onMouseEnter={() => setActive(f.key)}
            className={`group relative text-left px-5 py-4 transition-colors ${
              active === f.key
                ? "bg-[color:var(--background)]"
                : "hover:bg-[color:var(--background)]/60"
            }`}
          >
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
              {f.icon}
              {f.label}
            </div>
            <div className="mt-1 font-display text-lg tracking-tightest leading-none">
              {f.value}
            </div>

            {f.key === "guests" && active === "guests" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute z-10 top-full mt-2 left-0 right-0 md:right-auto md:w-72 rounded-xl border border-black/10 dark:border-white/15 bg-[color:var(--background)] p-4 shadow-2xl"
              >
                {(
                  [
                    ["Adults", "adults"],
                    ["Children", "children"],
                    ["Rooms", "rooms"]
                  ] as const
                ).map(([label, key]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-2"
                  >
                    <div>
                      <div className="text-sm">{label}</div>
                      <div className="text-[11px] text-[color:var(--muted)]">
                        {key === "adults" ? "Age 13+" : key === "children" ? "Age 2-12" : "Per stay"}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          setGuests((g) => ({
                            ...g,
                            [key]: Math.max(0, g[key] as number)
                          }))
                        }
                        className="h-7 w-7 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-[color:var(--accent)]"
                        aria-label={`Decrease ${label}`}
                      >
                        <Minus size={12} weight="bold" />
                      </button>
                      <span className="w-5 text-center font-mono text-sm">
                        {guests[key]}
                      </span>
                      <button
                        onClick={() =>
                          setGuests((g) => ({
                            ...g,
                            [key]: Math.min(8, (g[key] as number) + 1)
                          }))
                        }
                        className="h-7 w-7 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-[color:var(--accent)]"
                        aria-label={`Increase ${label}`}
                      >
                        <Plus size={12} weight="bold" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => setActive(null)}
                  className="mt-2 w-full text-xs uppercase tracking-[0.18em] text-[color:var(--accent)]"
                >
                  Done
                </button>
              </motion.div>
            )}
          </button>
        ))}

        <button
          className="magnetic group flex items-center justify-center gap-2 px-6 py-4 bg-[color:var(--foreground)] text-[color:var(--background)] hover:bg-[color:var(--accent)] transition-colors duration-300"
        >
          <MagnifyingGlass size={18} weight="regular" />
          <span className="text-xs uppercase tracking-[0.18em]">Search</span>
        </button>
      </div>

      {/* Quick filters */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[color:var(--muted)] mr-1">Trending:</span>
        {["Coastal retreats", "Mountain lodges", "Vineyard hotels", "Old town", "Desert camps"].map(
          (t) => (
            <button
              key={t}
              className="px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors"
            >
              {t}
            </button>
          )
        )}
      </div>
    </motion.div>
  );
}