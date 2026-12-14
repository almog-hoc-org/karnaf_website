# Design

## Theme

**White, ink and one orange. One typeface, six sizes, three weights.** The site sells two things — ליווי משקיעים and the digital courses — and the design steps back so they read clearly: a lot of air, short centred headings, a light-grey section alternating with white, at most one dark section per page.

הסצנה: ישראלי בן 32 בודק מהנייד אם יש על מי לסמוך לפני עסקה של מיליוני שקלים. האתר צריך להרגיש כמו מוצר של חברה רצינית ומסודרת, לא כמו דף נחיתה. שקט, מדויק, מספרים אמיתיים.

## Color Palette

The source of truth is `src/index.css`.

```css
:root {
  --background: 0 0% 100%;        /* white */
  --foreground: 240 3% 12%;       /* #1d1d1f ink */
  --secondary: 240 11% 96%;       /* #f5f5f7 — alternating section, card fill on white */
  --muted-foreground: 240 2% 44%; /* #6e6e73 — 5.0:1 on white, 4.6:1 on the grey */
  --border: 240 6% 83%;           /* #d2d2d7 hairline */
  --primary: 217 40% 11%;         /* blue-black: the dark section, dark buttons */
  --ink: 217 50% 7%;
  --accent: 24 80% 52%;           /* brand orange: the primary button, links */
  --accent-foreground: 240 3% 12%;/* ink on orange — AA at any size (white is 3.1:1) */
}
```

Orange appears on the primary action, on links and on the one number a section is about. Nothing else is coloured. Orange as text follows the surface (`text-accent`, see CLAUDE.md).

## Typography

- **One typeface, self-hosted: Heebo Variable** (`@fontsource-variable/heebo`, Hebrew + Latin preloaded). No second family, no serif, no mono — `font-serif`/`font-sans`/`font-mono` do not exist.
- **Six sizes, and only these** (`tailwind.config.ts` replaces Tailwind's scale, so `text-sm`, `text-2xl` or `text-[1.3rem]` produce nothing and fail `src/lib/typography.test.ts`):

| Class | Size | Use |
|---|---|---|
| `text-display` | `clamp(2.5rem, 6vw, 4.5rem)` / 1.1 / 700 | the page H1, one closing statement |
| `text-heading` | `clamp(1.75rem, 3.5vw, 2.75rem)` / 1.15 / 700 | section headings |
| `text-title` | 1.375rem / 1.3 | card titles (h3/h4 are 600) |
| `text-lead` | 1.25rem / 1.5 | the paragraph under a heading |
| `text-body` | 1.0625rem / 1.6 | text (also the `body` default) |
| `text-label` | 0.875rem / 1.45 | labels, captions, small print |

- **Three weights:** 400 text, 600 card titles / labels / buttons (`font-semibold`), 700 headings and numbers (`font-bold`). `h1`/`h2` are 700 and `h3`/`h4` 600 from `index.css` — no weight class on a heading. 500, 800 and 900 do not exist.
- **No letter-spacing** anywhere (`tracking-*` fails the test). Hebrew has no capitals: no `uppercase`.
- Numbers: same typeface, `font-bold tabular-nums`.
- No kicker above a heading unless it carries information. `PageHero` has no tag line: the H1 is the page's name, in the words people search for ("ליווי משקיעים", "קורס רכישת דירה").
- Line length: `max-w-[60ch]` or narrower for paragraphs.

## Layout

**Section spacing tokens** (mobile → desktop):

| Token | Mobile | Desktop |
|-------|--------|---------|
| `py-section-sm` | 3rem | 4rem |
| `py-section-md` | 5rem | 7rem |
| `py-section-lg` | 7rem | 10rem |
| `py-section-xl` | 10rem | 14rem |

**Cadence rule:** Index page לא יותר מ-3 sections רצופים באותו size. Mix md and lg.

**Container:** one content width — `max-w-6xl mx-auto px-5 md:px-6` (the nav and footer use it too). Prose narrows to `max-w-3xl`.

**Cards:** 24px radius (`rounded-2xl`/`rounded-3xl` are both 1.5rem). On white a card is the grey fill (`bg-secondary`) with no border; on the grey section it is white. Internal `p-6 md:p-8`. No nested cards, no double frames.

**Buttons — two kinds only:** `.btn-primary` (filled orange pill, ink label) and `.btn-link` (text link with an arrow). One primary per screen.

**No glassmorphism, no side-stripe borders, no card-grid-of-three repeating endlessly.** Where 3-up grid exists (Services, Properties), each card has different content shape (number eyebrow, title, body, list, optional badge) — not identical icon-heading-text template.

## Elevation / Shadows

`shadow-depth-1…4` — neutral ink, low opacity. Menus and popovers only; cards separate by fill, not by shadow.

## Motion

- Library: framer-motion (page transitions + scroll-linked effects) + custom IntersectionObserver-based `<Reveal>` (fade-up with a 6px blur-in). Smooth scroll is native CSS (`scroll-behavior`) — Lenis was removed for INP.
- **Scroll choreography (2026-09):** the homepage is a scroll story — hero course-window tilts flat, syllabus marquee reacts to scroll speed, manifesto words light up, method panel pins while steps scroll, testimonials stack, closing CTA opens to full bleed. Primitives live in `src/components/v2/scroll/`; how-to and pitfalls in `docs/SCROLL-MOTION.md`. One "big" scroll effect per screen.
- **Easing:** `ease-out-quart` / `ease-out-quint`. Never bounce, never elastic.
- **Duration:** 150-300ms for micro, 600-800ms for entrance reveals.
- `prefers-reduced-motion` **and** the accessibility widget's stop-animations profiles (`useStillMotion`): all Reveals collapse to instant, scroll-linked effects rest at their final state.
- **No layout-property animation** — only transform/opacity/filter.

GSAP intentionally absent — too heavy for a static-rendered marketing site, framer-motion + IO Reveal cover the use case.

## Components (custom v2 library)

`src/components/v2/`:

| Component | Use |
|-----------|-----|
| `<Reveal>` | fade-up on scroll enter |
| `<Section>` / `<SectionDark>` | size-token container; the dark one is flat ink with grain, no glow |
| `<StickyCTA>` | bottom-fixed mobile CTA, publishes `--sticky-cta-h` |
| `<RoiCalculator>` | equity-based ROI math for first-time buyers |
| `<TransactionLifecycle>` | timeline of process steps |
| `<TiltCard>` | 3D tilt on mouse |
| `<MagneticButton>` | magnetic hover for primary CTAs |
| `<Sparkline>` | inline mini chart |
| `<ClipImage>` | masked image with editorial shape |
| `<Eyebrow>` | small label (Hebrew: no uppercase) |
| `scroll/<SplitReveal>` | headline rising word by word from a mask (`trigger="load"` is CSS-only, for the H1) |
| `scroll/<ScrollWords>` | statement whose words light up with scroll |
| `scroll/<StackCards>` | sticky cards dealt onto a stack |
| `scroll/<VelocityMarquee>` | endless ribbon that surges with scroll speed |
| `scroll/<ExpandOnScroll>` | inset card that opens to full bleed |
| `scroll/<ParallaxImage>` | bottom-up clip reveal + parallax |
| `scroll/<ScrollProgress>` | amber reading-progress line (RTL fill) |
| `<FitQuiz>` | multi-step qualification |

shadcn/ui primitives: Button, Accordion, Toast, Tooltip, Input, Select, Tabs, Form (in `components/ui/`).

## Animation Conventions

- **Entrance:** Reveal with `delay: i * 0.08` for staggered lists. Max 4-5 stagger items, then collapse.
- **Hover on cards:** `hover:-translate-y-1 hover:shadow-depth-3 transition-all duration-300`.
- **Hover on buttons:** color transition only (no scale — scale shifts layout).
- **Page transition:** framer-motion `<AnimatePresence>` in `SharedLayout` — 250ms fade.

## Iconography

Lucide React only. No emoji as icons. Standard sizes 16/18/24/32 (4px-grid). Stroke-width 2. Always paired with logical text label (not icon-only buttons unless WCAG-compliant aria-label).

## Imagery

- Heroes are type and a working tool, not photography: the home page carries a live cost check (`components/home/HeroCostCheck.tsx`). No stock or generated city photos — real photography of the team or real deals only, when it exists.
- OG image: 1200×630, rendered from the site's own fonts and palette by `scripts/og-image.mjs` (run by hand, commit `public/og-image.jpg`).
- Mascot (קרנף): the logo mark only.
- No founder stock photos. Real photoshoot or none.

## RTL Hebrew Specifics

- `<html dir="rtl" lang="he">`.
- `tabular-nums` on all numbers (prices, stats, dates).
- Phone numbers: `dir="ltr"` inline.
- Quotes: gershayim `״` not ASCII `"`.
- Direction-aware icons: `ArrowLeft` is "next" in RTL, not `ArrowRight`.
- Logical CSS: prefer `ms-`/`me-`/`ps-`/`pe-` over `ml`/`mr`/`pl`/`pr` where Tailwind supports it.
