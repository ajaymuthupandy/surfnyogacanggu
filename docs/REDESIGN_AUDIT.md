# Surf & Yoga Canggu: redesign audit and plan

Audited 12 October 2026. Sources: the live site at surfnyogacanggu.com (WordPress + Astra + Elementor), its WordPress REST API (`/wp-json/wp/v2/pages`, `/media`), the rendered HTML and Elementor CSS for each page, and a Playwright run at 1440px and 390px (`scripts/audit-reference.mjs`).

The local repository was empty, so the new site is built from scratch in Next.js. All copy, prices and photos come from the live site; nothing was invented. Where the live site contradicts itself, the decision taken is recorded below under "Content conflicts".

---

## 1. What exists today

### Routes found

| Live URL | Status | What it is | New site |
|---|---|---|---|
| `/` | 200 | Home | `/` |
| `/surf/` | 200 | Surf coaching, levels, FAQs, extra-lesson price | `/surf` |
| `/yoga/` | 200 | Yoga, drop-in prices, schedule image | `/yoga` |
| `/packages/` | 200 | Balance / Yogi / Surf packages, 3–13 nights | `/packages` |
| `/holy-camp/` | 200 | "The Retreat": rooms, shala, pool, food | `/retreat` (301 from `/holy-camp`) |
| `/location/` | 200 | Padonan, Canggu, beaches | `/location` |
| `/team/` | 200 | Priyal, Atre, Id Yani, kitchen team | `/team` |
| `/faqs/` | 200 | 16 FAQs | `/faqs` (grouped by topic) |
| `/contact/` | 200 | Contact details, two duplicate forms | `/contact` |
| `/our-partners/` | 200 | Canggu Studio, Stretchr, Gravity Stretching | `/our-partners` |
| `/green-season-in-bali/` | 200 | Rainy-season article (Dec 2025) | `/green-season-in-bali` |
| `/terms-conditions/` | 200 | Full T&Cs | `/terms-conditions` (verbatim) |
| `/spa-treatments/` | 200 | Balinese massage prices | folded into `/packages#extras` (301) |
| `/additional-activites/` | 200 | Placeholder text repeated 7×, describes the Mirissa camp | `/packages#extras` (301) |
| `/about-us/` | 200 | 2022 copy contradicting the Team page | `/team` (301) |
| `/level-1` … `/level-2-2`, `/twin-room/` | 200 | Orphaned 2021 fragments | 301 to `/surf#levels`, `/retreat#rooms` |
| `/our-blog/` | 200 | Lists Sri Lanka (Arugam Bay) posts | not ported; temporary redirect to `/` |
| `/elementor-10643/` | 200 | "Coming soon" draft | 301 to `/` |
| `/things-to-do/` | 404 | Linked from Location and Partners | removed |
| S&Y Foundation (`surfnyogaretreats.com/s-y-foundation/`) | 404 | In "More info" menu | removed |

### Booking destinations (verified)

- `https://bookings.surfnyogabali.com/en`, plus `/product/balance-package`, `/product/surf-package` and `/product/yogi-package`: all 200, titled "Surf & Yoga Bali". These are kept.
- The "Book now" buttons on Surf, Retreat and Spa pointed to `surf-yoga-mirissa.bookinglayer.com/.../arugam-bay`, which is the **Sri Lanka** booking engine. All fixed.

### Measured on the live site (Playwright, Chrome)

| Page | Requests | Transfer | Notes |
|---|---|---|---|
| Home | 122 | 4,988 KB | Grey empty blocks where sections never load |
| Retreat | 127 | 8,619 KB | |
| Surf | 111 | 2,206 KB | 404 image |
| Location | 104 | 1,326 KB | 3 broken images, 3 images without alt |
| Partners | 106 | 1,156 KB | 4 images without alt |

- **Horizontal overflow of 5px on every page at 390px.**
- 17 image files referenced by the site return 404 (e.g. `2021/08/LEVEL1.1.jpeg`, `2022/03/longboarder.jpg`, three Unsplash photos on Location).
- The Yogi and Surf packages render as **blank space** on Packages: their entrance animations never fire, so two of the three products are invisible.
- On mobile, the green promo bar, cookie banner and WhatsApp bubble cover most of the first screen.

---

## 2. Prioritised defects

### Critical: blocks bookings or misinforms

1. Book Now buttons on Surf, Retreat and Spa open the Sri Lanka booking engine.
2. Two of three packages are invisible on the Packages page (failed animation).
3. Three phone numbers: `+62 821 3143 859` (home + WhatsApp widget), `+62 813143859` (contact page, missing a digit), and `tel:+94741369466` (a Sri Lankan number behind both "Phone" links).
4. Two contact forms on one page, with no visible confirmation behaviour.
5. FAQ "COVID precautions" cites **Sri Lankan** government guidelines.

### High

6. 17 broken images; blank grey sections on Home.
7. Footer copyright "© 2022"; footer menu links "COVID 19 Safety" and "Privacy policy" go to anchors that don't exist on the Terms page.
8. Mobile overflow; the promo bar takes about a third of the first mobile screen.
9. 5–8.6 MB pages and 100+ requests (Elementor, Instagram feed plugin, cookie plugin, GA, WhatsApp widget).
10. The yoga schedule exists only as an image (no text alternative) and as a private Canva link (403).
11. Teal headings on white (#7fc8c9 on #fff ≈ 1.9:1) and white text over busy photos fail WCAG contrast.

### Medium

12. Typography: Montserrat in all caps throughout, centred everything, identical overlay cards.
13. No visible logo in the header (navigation only).
14. Copy errors: "retrerat", "CAMPIS", "alocate", "1o1", "22.950.00 IDR".
15. Orphaned and placeholder pages indexed (about-us, level pages, "coming soon", activities placeholder).

---

## 3. Content conflicts and decisions (owner to confirm)

| Topic | Live site says | Used on new site | Action for owner |
|---|---|---|---|
| Room count | "7 cozy rooms" (Home); room list 3 + 3 + 1 = 7; "6 guest rooms… up to 12 guests" (Retreat) | **7 rooms**; no guest count | Confirm |
| Surf lesson format | "Only 1o1 sessions" (Surf); "5x Private one on one lessons" (7-night card); "semi-private" (5–13-night inclusion tabs); "max 1:5 ratio" (FAQ) | Surf page keeps the 1:1 description; packages say "N surf lessons" without a format; FAQ keeps 1:5 | **Confirm which is current** |
| Dinners | "Weekly Indonesian dinner" (FAQ) vs "7× dinner" (packages) | Dinner every night (from packages) | Confirm |
| Minimum age | Kids from 6 surf (FAQ) vs "Travelers must be at least 24 years old" (T&C 3.7) | Both kept verbatim in their places | **Legal review of T&C 3.7** |
| Contact email | `hello@surfnyogabali.com` (most places), `hello@surfnyogacanggu.com` (one FAQ link) | `hello@surfnyogabali.com` | Confirm |
| About Us | Vegan camp founded by "Gracy and Priyal", 1% to Ocean Cleanup, tree planting (2022) | Not used: it contradicts the current Team page and the claims can't be verified | Re-supply if still true |
| Promo bar "We Stand with People of Gaza in Solidarity!" | Live announcement bar | Not carried over (the offers moved to Packages/Home; this isn't an offer) | Owner's call whether to show it, and where |
| T&C website reference | "www.surfnyogabali.com" | Verbatim | Confirm |
| 10-night Surf / Double price | "22.950.00 IDR" | IDR 22,950,000 (the €1,110 figure confirms it) | Confirm |

Time-limited offers are data (`src/content/site.ts → offers`) with an `until` date. The October "BALIWAVES" code hides itself after 31 Oct 2026, because pages revalidate daily.

---

## 4. Image inventory

58 photos were taken from the site's own media library (`2022/10`, `2024/07`, `2025/06`, `2025/12`, `2026/01`), resized to at most 2000px and given descriptive names in `public/images/`. One contextual Unsplash photo that the live site already used (Galungan penjor, credited) appears on the Green Season page.

| Subject | Files | Notes |
|---|---|---|
| Surf action and coaching | `surf-*`, `beach-sunset-canggu` | Max 1500px wide: soft on large retina screens |
| Yoga and shala | `yoga-*`, `workshop-*` | `yoga-shala-morning-class` is 2000px |
| Rooms | `room-*` | 2022 shoot (2000px). Room types are assigned by what's visible (queen bed → Double, two singles → Twin). **No photo shows the Quadruple's bunk bed**, so neutral detail shots are used for that room. |
| Pool, garden, dining, food | `pool-*`, `garden-*`, `dining-*`, `food-*`, `lounge-*` | |
| Team | `team-*` | Pairings follow the live Team page. Priyal and Id Yani are only 400×400px. |
| Schedule | `yoga-weekly-schedule.jpg` | Kept for reference; the page renders the schedule as an HTML table |

Not used: Unsplash rice terraces (Ubud-style terraces, not Canggu), `pool3.jpg` (a round pool that doesn't match this property) and `header2.jpg` (location unverified).

**Photo requests for the owner:** the Quadruple room, the 12 m pool at eye level, the rice fields next to the camp, Priyal and Id Yani at higher resolution, and video-analysis sessions.

---

## 5. Design direction

**Idea: "a slow morning on the coast".** An editorial travel-journal feel rather than a resort brochure: warm lime-washed surfaces from the rooms, deep ocean blue for contrast, and the brand's own lagoon teal and jungle green (sampled from the logo mark) used as accents.

- **Palette:** ivory `#f6f2e8`, paper `#fffdf8`, sand `#dccbad`, ocean `#173b46` / `#0f2a33`, lagoon `#7fc8c9` (dark surfaces only), jungle `#47704c` (accent text, 5.1:1 on ivory), clay `#a9532c` (offers, errors; 4.7:1 on ivory).
- **Type:** Fraunces, an optical-size serif with a soft, slightly retro surf warmth, for headlines, with italic phrases as the signature gesture. Instrument Sans for interface and body text. Both are OFL-licensed and loaded via `next/font`. All type sizes use `clamp()`.
- **Composition:** asymmetric 12-column grids, staggered image heights, numbered typographic indexes instead of icon cards, ruled lists, and one full-bleed photo moment per page. Dark bands are used sparingly for rhythm.
- **Shape:** 4px radius on controls and none on photos; no pills, glow or glassmorphism.
- **Motion:** quiet. Masks unveil photos, text rises 28px, light parallax on desktop only, CSS-only hero entrance on desktop, and everything is disabled under reduced motion.

## 6. Implementation plan (done)

1. Content layer (`src/content/*`): every fact typed in one place, with sources noted.
2. Design tokens and type scale in `globals.css` (Tailwind v4 `@theme`).
3. Shell: header (scroll state, hide on scroll down, accessible mobile menu), footer, skip link.
4. Pages: Home, Surf, Yoga, Packages, Retreat, Location, Team, FAQs, Contact, Partners, Green Season, Terms, 404.
5. Interactions: package explorer, surf level tabs, accordion, gallery lightbox, contact form with server route.
6. SEO: per-page metadata, canonical URLs, OG images, sitemap, robots, LodgingBusiness and FAQPage JSON-LD, and 301s for legacy URLs.
7. QA: Playwright suite (52 tests), screenshot QA at 1440/1024/768/390, Lighthouse.

See `README.md` for results, outstanding items and deployment.
