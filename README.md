# Surf & Yoga Canggu website

The redesigned website for Surf & Yoga Canggu, an all-inclusive surf camp and yoga retreat in Padonan, Canggu, Bali. It replaces the WordPress/Elementor site at surfnyogacanggu.com.

- **Audit, content decisions and design rationale:** [`docs/REDESIGN_AUDIT.md`](docs/REDESIGN_AUDIT.md)
- **Stack:** Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript (strict), Tailwind CSS v4, GSAP + ScrollTrigger (loaded after hydration), Lucide icons, Playwright.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: only needed for the contact form to send email
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint`, `npm run typecheck` | ESLint, TypeScript |
| `npm test` | Playwright suite (builds must exist; starts `next start` on port 3478 automatically) |
| `npm run qa -- <baseUrl> <outDir> [routes] [widths]` | Full-page screenshots plus overflow, alt, console and hidden-content checks |

Playwright uses the locally installed Google Chrome (`channel: "chrome"`). To use the bundled browser instead, run `npx playwright install chromium` and set `PW_CHANNEL=` (empty).

## Editing content

Everything factual lives in typed files under `src/content/`:

| File | Contents |
|---|---|
| `site.ts` | Contact details, booking URLs, navigation, social links, sister camps, **time-limited offers** (`until` date hides them automatically) |
| `packages.ts` | All package prices (IDR + € guide) for 3/5/7/10/13 nights, inclusions, extras, yoga passes |
| `faqs.ts` | FAQ groups (also emitted as FAQPage structured data) |
| `surf.ts`, `schedule.ts`, `team.ts` | Surf levels, weekly yoga/activities timetable, team bios |
| `images.ts` | Every photo with dimensions, alt text and crop focal point |
| `terms.json` | Terms & conditions, verbatim from the old site |

Pages are statically generated and revalidated daily, so date-based offers expire without a redeploy.

## Architecture

```
src/app/                    routes (server components by default)
  api/contact/route.ts      contact form → Resend email API (server-only secrets)
  sitemap.ts, robots.ts     SEO; legacy WordPress URLs are 301-redirected in next.config.ts
src/components/
  layout/                   SiteHeader (client: scroll state, mobile menu), SiteFooter
  motion/MotionController   one GSAP controller per page, driven by data-reveal / data-clip / data-parallax
  media/Photo, Gallery      next/image wrapper with crops and effects; accessible lightbox (<dialog>)
  packages/PackageExplorer  stay-length switcher with all room prices and inclusions
  surf/LevelFinder          ARIA tabs for surf levels
  yoga/Schedule             timetable (<table> on desktop, <details> per day on mobile)
  contact/ContactForm       validated form; never shows success unless the server confirms delivery
  ui/                       Button/TextLink, Accordion, page blocks (PageHero, ClosingCta, FactIndex…)
src/content/                data (see above)
scripts/                    qa.mjs (visual QA), audit-reference.mjs (audits the old site)
tests/site.spec.ts          Playwright end-to-end tests
```

Client JavaScript is limited to the header, accordion, tabs, package explorer, gallery, contact form and motion controller. GSAP is dynamically imported after hydration.

## Contact form configuration

The form posts to `/api/contact`, which sends email through [Resend](https://resend.com). Set these **server-side** variables (never `NEXT_PUBLIC_`):

| Variable | Example |
|---|---|
| `RESEND_API_KEY` | `re_…` |
| `CONTACT_TO_EMAIL` | `hello@surfnyogabali.com` |
| `CONTACT_FROM_EMAIL` | `Surf & Yoga Canggu <website@surfnyogacanggu.com>` (domain must be verified in Resend) |

**Without these, the form does not pretend to work.** It validates input, then tells the visitor that online messages aren't switched on yet and that nothing was sent, and offers a pre-filled email link and WhatsApp. A honeypot field filters basic spam.

## Test results (12 Oct 2026)

- **Production build:** passes. All 12 pages and the 404 are prerendered statically (plus the icons, sitemap and robots); `/api/contact` is the only dynamic route.
- **TypeScript and ESLint:** clean.
- **Playwright:** 52/52 passing on desktop (1440px) and mobile (Pixel 7). Covers every route (one `h1`, no console errors, no horizontal overflow), the 404 page, legacy redirects, all internal links returning 200, no `href="#"`, mobile menu (focus trap, Escape, focus return, navigation), FAQ accordion by keyboard, surf level tabs by arrow keys, package price switching and booking URLs, gallery lightbox, contact form validation and honest failure, back/forward navigation, reduced motion, and the skip link.
- **Visual QA:** full-page screenshots reviewed at 1440, 1024, 768 and 390px; no overflow, broken images or missing alt text.
- **External links:** all 34 checked; the booking engine, WhatsApp, socials, partners, sister camps and the e-visa site all respond.

### Lighthouse (production build, local server)

| Page | Desktop perf | Mobile perf | A11y | Best practices | SEO | Mobile LCP (simulated) | CLS |
|---|---|---|---|---|---|---|---|
| Home | 100 | 80 | 100 | 100 | 100 | 4.5 s | 0 |
| Surf | 100 | 91 | 100 | 100 | 100 | 3.5 s | 0 |
| Yoga | 100 | 93 | 100 | 100 | 100 | 3.2 s | 0 |
| Packages | 100 | 93 | 100 | 100 | 100 | 3.3 s | 0 |
| Retreat | 94 | 89 | 100 | 100 | 100 | 3.8 s | 0 |
| Location | 100 | 84 | 100 | 100 | 100 | 4.5 s | 0 |
| Contact | 99 | 94 | 100 | 100 | 100 | 3.1 s | 0 |

Desktop LCP is 0.7–1.2s. Lighthouse's mobile figure is a *simulated* slow-4G estimate that models text LCP as waiting for web fonts. In a run with real (applied) throttling (4× CPU, 1.6 Mbps, 150ms RTT), the homepage LCP measured **1.3s**. Page weight fell from 5–8.6 MB on the old site to 0.45–0.78 MB, and requests from 100–127 to 20–29 on mobile (36–44 on desktop, which loads more below-the-fold images). CLS is 0 everywhere. Field data (CrUX) can only be measured after launch.

## Deployment

This is a standard Next.js app with one Node API route, so it needs a Node.js host (Vercel, Netlify, or a Node server/VPS). The current site is WordPress, so **this build has not been deployed and the live site is unchanged.**

**Vercel (simplest):**
1. Push the repo to GitHub and import it in Vercel (framework preset: Next.js).
2. Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` under Environment Variables.
3. Check the preview URL, then point `surfnyogacanggu.com` DNS at Vercel.

**Node server:** `npm ci && npm run build && npm start` (set `PORT` as needed) behind a reverse proxy with HTTPS.

Before switching DNS:
- Export anything from WordPress you want to keep (the blog currently lists Sri Lanka posts and isn't ported).
- The legacy URLs listed in `next.config.ts` redirect automatically; submit the new `sitemap.xml` in Search Console.
- The old site loaded Google Analytics (`G-BCVKEGXH6Z`) behind a cookie banner. Analytics was **not** carried over; add it with a consent solution if you still need it.

## Outstanding items

- **Owner decisions** (details in the audit): surf lesson format (1:1 vs semi-private), room/guest count, the T&C minimum age of 24, the dinner schedule, whether to keep the "About" mission claims and the Gaza solidarity message.
- **Photography:** no verified photo of the Quadruple room (a detail shot stands in), and the Priyal and Id Yani portraits are only 400×400px.
- **Privacy policy:** none exists (the old footer link pointed to a missing anchor). One should be written before the contact form goes live.
- **Contact form:** needs Resend credentials (above).
- **Yoga schedule:** transcribed from the January 2026 graphic. Update `src/content/schedule.ts` when it changes.
- **Instagram feed:** the old site embedded a plugin feed. It's replaced with a profile link to avoid third-party scripts and stale cached posts.
