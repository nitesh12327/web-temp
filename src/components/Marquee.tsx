"use client";

const ITEMS = [
  "Comporta",
  "Patagonia",
  "Kyoto",
  "Tuscany",
  "Big Sur",
  "Marrakech",
  "Faroe Islands",
  "Cartagena",
  "Provence",
  "Tulum",
  "Hokkaido",
  "Crete"
];

export default function Marquee({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const cls =
    tone === "dark"
      ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
      : "bg-[color:var(--background)] text-[color:var(--foreground)] border-y border-black/5 dark:border-white/10";
  return (
    <div className={`${cls} py-5 overflow-hidden`}>
      <div className="marquee-track flex gap-12 whitespace-nowrap font-display text-2xl md:text-3xl tracking-tightest">
        {[...ITEMS, ...ITEMS].map((c, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            {c}
            <span className="opacity-50">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}