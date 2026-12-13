# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Karnaf Nadlan (קרנף נדל"ן) — a Hebrew RTL marketing website for a real estate knowledge & investment company. Two commercial tracks: the self-serve digital course "המדריך המעשי לרכישת דירה" (₪950, direct Schooler checkout) and premium 1:1 investor accompaniment (lead form → karnaf-crm + Google Sheets via Make). Built with React 18 + TypeScript + Vite, statically pre-rendered with `vite-react-ssg`, hosted on Vercel. Leads POST to an external karnaf-crm Supabase edge function — there is no backend in this repo.

## Commands

- `npm run dev` — dev server on port 8080
- `npm run build` — production build. Postbuild: trims preloads, writes `dist/sitemap.xml` + `dist/llms.txt` from the built HTML (`scripts/generate-sitemap.mjs`; the hand-written top of llms.txt is `scripts/llms-intro.md`), fails on broken characters (`check-utf8`) and on an entry bundle over budget (`check-bundle`)
- `npm run lint` — ESLint
- `npm test` — vitest unit tests (`src/**/*.test.ts`: calculators, formatters, finance rules, llms intro facts)
- `npm run preview` — preview production build

## Architecture

**Routing:** React Router v6 with lazy-loaded pages wrapped in `SharedLayout` (Navigation + FooterBar + WhatsApp FAB + Accessibility widget + Framer Motion page transitions). The desktop `StickyCTA` (course cross-sell) is hidden on `/contact`, `/course`, `/premium` and `/mortgage`, and on 1:1-offer blog articles — never downsell a lead funnel.

**Path alias:** `@/` → `src/`

**Key directories:**
- `src/pages/` — route-level page components (Index, CoursePage, ServicesPage, etc.)
- `src/components/` — shared components; `components/ui/` is shadcn/ui primitives
- `src/layouts/SharedLayout.tsx` — wraps all routes with nav, footer, floating CTAs
- `src/data/` — static content (articles, curriculum, FAQ, team, testimonials). `companyStats.ts` is the single source for proof numbers (375+ לקוחות ותלמידים, 328 תלמידים, 8+ שנות ניסיון, מאז 2017) — one label per number, never hard-code them in copy
- `src/data/deals.ts` — real signed deals for `components/home/DealLedger.tsx` (home after the proof section, `/premium` before the closing form). Empty until the owner supplies deals; the ledger renders nothing while it is. Only deals that happened, contract numbers, with the customer's written consent, city and month only — never a sample or placeholder row. Testimonials carry no star rating for the same reason: nobody gave a score
- `src/lib/constants.ts` — the one WhatsApp number, social links, contact info, course price + checkout URL seam
- `src/lib/whatsapp.ts` — chatLink/businessLink/premiumLink builders. **Every WhatsApp link on the site opens the one business line 055-996-6175** (`WHATSAPP_BUSINESS_NUMBER`, overridable via `VITE_WHATSAPP_NUMBER`); the old intake bot is no longer linked from anywhere. Only the prefilled text varies by page — a natural first-person opener per `ChatIntent` (never a bracketed page tag); `/premium` carries the 1:1 accompaniment message, resolved for site-wide chrome (nav, sticky bar, floating button) by `useWhatsAppLink` in `src/hooks/`
- `src/lib/checkout.ts` — buildCheckoutUrl (Schooler URL + utm/click-id passthrough)
- `src/lib/leadSubmission.ts` — dual lead delivery: Make/Sheets mirror + karnaf-crm intake. A lead counts as sent when either channel accepts it (a CRM 4xx is a real refusal; a CRM outage falls back to the sheet — docs/LEADS.md). Every lead form navigates to `/thank-you?src=&service=` on success (`src/pages/ThankYouPage.tsx`, noindex) — that URL is the ad platforms' Lead conversion; `trackLead` in `lib/pixel.ts` attaches a relative `value` per source
- `src/lib/analytics.ts` — env-gated GA4/Clarity loader + funnel events (mirrors Meta Pixel)
- `src/lib/bottomBar.ts` — bottom bars (desktop `StickyCTA`, `/course` `CoursePriceBar`) publish their height to `--sticky-cta-h`; the WhatsApp FAB and accessibility button lift above it, and the FAB steps aside on `/course` while the price bar shows
- `src/components/WebinarCapture.tsx` — the free lead magnet (webinar) as a first-class form: home, blog index, `/course` after the close, and the quiz's "עוד מוקדם" result. `WEBINAR_URL` lives in `lib/constants.ts`
- `src/data/blog/` — the blog: one article per file in `posts/` (schema in `types.ts`: cover with photo credit/license, takeaways, sources, faq, `offer`), collected by `src/data/articles.ts`. Every figure in an article needs a dated source in `sources`. Article data reaches pages only through build-time route loaders (`src/data/blog/ssr.ts`, wired in `App.tsx`): the blog index gets `ArticleSummary` (no body), an article page gets its own article — never import `articles` from a component, or every body lands in the entry bundle again
- `src/components/blog/ArticleOffer.tsx` — one offer per article from `article.offer` / `offerLine` (course vs. premium), used mid-article and as the end banner; premium articles also switch off the desktop course StickyCTA (`useSuppressStickyCta`)
- `src/data/finance/rules2026.ts` — every rate/limit a calculator uses (prime, …), each with `asOf`, optional `validTo` and a dated source; a test fails when a rule expires. `src/lib/format.ts` (`formatILS`) and `src/lib/calc/` hold the shared formatting and pure calculation logic
- `/tools` — free calculators. `src/data/tools.ts` lists them (our own under `/tools/*`, Karnaf Analyst's open on analyst.karnafnadlan.com via `analystLink()` in `lib/constants.ts`); pages in `src/pages/tools/`, shared UI in `src/components/tools/` (`ChipGroup`, `MoneyInput`, `ResultPanel`, `Range`, `ToolCallout`), logic + golden tests in `src/lib/calc/`. Calculators pre-render their defaults, read a shared link (`?price=…`) after mount, and mirror state back to the URL through `useToolUse` (`src/hooks/use-tool-use.ts`, which also fires `tool_use` once). Show number ranges with `<Range>` — each end isolated LTR, the pair in Hebrew reading order — never a whole range inside `dir="ltr"`. An article links to its calculator with `tool: "<slug>"`. Tool copy never implies the calculators are part of the course
- `src/components/rich-media/VideoPlayer.tsx` — click-to-play facade (Vimeo via `course/VimeoEmbed`, YouTube nocookie); no player library
- `src/hooks/` — custom hooks. Site chrome that varies by path (nav, sticky bars, WhatsApp links) reads `useShellPathname()`, not `useLocation()` — Vercel serves the pre-rendered 404.html at every unknown URL, and the chrome must hydrate as rendered for `/404` before switching to the real path

**Styling:** Tailwind CSS 3 + shadcn/ui design system. White, ink and one orange (see DESIGN.md): white page, `bg-secondary` (#f5f5f7) for the alternating section and for cards on white, at most one dark section per page and never the hero (except `/mortgage`) — the nav's light-text mode follows `darkHeroPrefixes` in `Navigation.tsx`. One content width (`max-w-6xl`), 24px card radius, two buttons only (`.btn-primary`, `.btn-link` in `index.css`). Colors defined as HSL CSS variables in `src/index.css`. `text-accent` is surface-aware: on light surfaces it is `--accent-ink` (AA at any size), and the brighter `--accent-deep` only on headings and display/2xl+ sizes; on dark surfaces it is the bright `--accent`. A dark surface must be recognisable to CSS — `bg-primary`, `bg-foreground`, a `bg-[hsl(var(--ink))]`/`bg-[hsl(217_…)]` class, or `.surface-dark` when the background comes from an inline style (`SectionDark`, dark `PageHero`, sticky bars) — otherwise accent text on it turns dark and unreadable. The bright `--accent` is a fill colour; `bg-accent` is unchanged, and accent buttons hover with `hover:bg-accent-hover`, never `bg-accent/90` (the label drops under AA). Shadows are neutral ink with an offset (`shadow-glow-*` are kept as names only) — no coloured glows. Layered shadows (`depth-1` through `depth-4`). Uses `tailwindcss-animate` for animations.

**Animation:** Framer Motion only (page transitions, reveals, scroll effects). Nothing above the fold may start at `opacity:0` in the pre-rendered HTML — it stays invisible until hydration and wrecks LCP: hero copy uses the CSS `.rise-in` entrance (slide only, no fade), and the first page renders without its route-transition (`AnimatePresence initial={false}`). Smooth scrolling is native CSS (`scroll-behavior` + `scroll-padding-top`). Do not add GSAP/Lenis back — they were removed deliberately for INP/bundle size (see docs/UPGRADE.md). Scroll-linked primitives live in `src/components/v2/scroll/` (read `docs/SCROLL-MOTION.md` first): map any `target`-bound `scrollYProgress` through `useScrubbed`, never the range form of `useTransform` (framer 12 binds the accelerated version to the whole page); gate motion with `useStillMotion` (SSR-safe, honors the a11y widget) and give the still state explicit rest values, not `style={undefined}`.

**Fonts:** One typeface, self-hosted (Heebo Variable, imported in `src/main.tsx`; `scripts/cleanup-preloads.mjs` keeps only its hebrew/latin preloads). No Google Fonts `<link>` tags. The type scale is closed: six sizes (`text-display`, `text-heading`, `text-title`, `text-lead`, `text-body`, `text-label`) and three weights (`font-normal` 400, `font-semibold` 600, `font-bold` 700) — `tailwind.config.ts` replaces Tailwind's own scale, so `text-sm`, `text-2xl`, `text-[1.3rem]`, `font-medium`, `font-black`, `font-serif` and `tracking-*` produce nothing, and `src/lib/typography.test.ts` fails on them. `h1`/`h2` are 700 and `h3`/`h4` 600 from `index.css`: never put a weight on a heading. Numbers are the same typeface, `font-bold tabular-nums`. Hebrew labels never take `uppercase`; don't put a kicker above a heading unless it carries information. Numbers are stated, not counted up. No decorative radial glows; the one scroll-driven warm light in `DealStory` is the exception. In copy the product is "המדריך המעשי לרכישת דירה" and then "הקורס" (masculine) — never "התוכנית", except inside a customer's own quote.

**Commerce:** One digital product, one price — ₪950 (anchored against real market prices of adjacent services, not a strikethrough tag), defined once in `src/lib/constants.ts`. Purchase CTAs go straight to the hosted Schooler checkout (default baked in; `VITE_CHECKOUT_URL` overrides). The course is fully self-serve — never add personal-support/analyst promises to course copy; 1:1 accompaniment belongs to /premium only.

**Image optimization:** `vite-plugin-image-optimizer` compresses PNG/JPEG/SVG at build time.

## RTL / Hebrew

This is an RTL Hebrew site. All text content is in Hebrew. Layout direction considerations apply to margins, paddings, and flex/grid alignments.
