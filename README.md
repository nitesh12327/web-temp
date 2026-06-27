# Serenova, Hotels for the Unhurried

A curated, slow-stay hotel booking experience. Hand-picked properties across the Mediterranean, the Andes, and the Pacific. Built with Next.js 14, Tailwind CSS, Motion, and Phosphor icons.

## Stack

- Next.js 14 (App Router, RSC + Client islands)
- Tailwind CSS 3 (custom palette: bone, ink, ember, moss)
- Motion (`motion/react`) for scroll-driven reveals, parallax, marquees, magnetic CTAs
- Phosphor Icons (single family, `weight="regular"` default)
- Fraunces display + Inter UI + JetBrains Mono numbers
- Fully honors `prefers-reduced-motion` and `prefers-color-scheme`

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Design notes

- **Dials:** `DESIGN_VARIANCE 7`, `MOTION_INTENSITY 7`, `VISUAL_DENSITY 4`
- **Palette:** rotated away from the AI-default beige+brass family. Single ember accent (`#C2613A`) is locked across the entire page.
- **Type:** Fraunces for display, Inter for UI, JetBrains Mono for numeric metadata. Italic descender clearance (`leading-[1.1]` min) is respected on every italic display word.
- **Animation discipline:** every animation is motivated. Hero parallax, `whileInView` stagger on collections, alternating parallax on the experiences grid, magnetic CTAs (`.magnetic` utility), marquee for breadth. All gated behind `useReducedMotion()`.
- **Zero em-dashes** in any visible string. Hyphens only.
- **Accessibility:** WCAG AA contrast on every CTA, focus rings preserved, `aria-label`s on icon-only buttons, semantic `<header>` / `<main>` / `<footer>` / `<section>` / `<nav>`.

## File map

```
src/
  app/
    layout.tsx       # fonts, metadata, viewport
    page.tsx         # page composition
    globals.css      # tokens, marquee keyframes, grain overlay
  components/
    Navbar.tsx
    Hero.tsx
    BookingWidget.tsx
    Marquee.tsx
    FeaturedStays.tsx
    Experiences.tsx
    Testimonials.tsx
    Journal.tsx
    Membership.tsx
    Footer.tsx
```

## License

MIT