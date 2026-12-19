# CyberDarkRoom — Complete Website (Next.js)

**Secure. Defend. Empower.**

A cybersecurity services & professional training company website, built from the *CyberDarkRoom Complete Website Blueprint* and designed in the **"CRIMSON × ACID LIME"** luxury futuristic cyberpunk aesthetic: obsidian/graphite foundations (~60% dark surfaces), acid lime for primary interactive elements, crimson for atmospheric lighting and decorative emphasis, emerald as a supporting accent — with graphite glassmorphism, a cinematic hero with holographic rings and a futuristic skyline, and purposeful cinematic motion. **The intro gate overlay has been removed** (per user request): visitors land directly on content.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · GSAP 3 + Framer Motion (available for extended choreography; the core motion engine is dependency-light CSS/rAF by design) · zero runtime font dependency (self-hosted WOFF2 via `next/font/local`).

---

## Quick start

```bash
npm install        # or: npm ci
npm run dev        # develop at http://localhost:3000
```

Production:

```bash
npm run build      # static-generates all 39 routes
npm start          # serve at http://localhost:3000
```

> Node.js 18.18+ (Node 20/22/24 recommended). No environment variables, no external services, no database.

---

## Project structure

```
cyberdarkroom-nextjs/
├── src/
│   ├── app/                        # App Router — one folder per route
│   │   ├── layout.tsx              # root layout: fonts, metadata, global chrome
│   │   ├── page.tsx                # Home (hero, trust, sides, arsenal, academy,
│   │   │                           #   stats, why, workflows, labs rail, blog, CTA)
│   │   ├── globals.css             # the entire CRIMSON × LIME design system
│   │   ├── about/ team/ faq/ get-started/ contact/
│   │   ├── services/page.tsx       # services index
│   │   ├── services/[slug]/        # 6 SSG service pages (VAPT, Ethical Hacking,
│   │   │                           #   Bug Bounty, Network Security, SOC, IR)
│   │   ├── courses/page.tsx        # academy index
│   │   ├── courses/[slug]/         # 4 SSG course pages (Ethical Hacking, Web VAPT,
│   │   │                           #   API Security, SOC L1 With AI)
│   │   ├── blog/page.tsx           # blog index with category filter
│   │   ├── blog/[slug]/            # 12 SSG article pages
│   │   ├── privacy-policy/ terms/ cookies/
│   │   ├── not-found.tsx           # custom 404
│   │   ├── sitemap.ts robots.ts    # generated at build (34 URLs)
│   ├── components/                 # reusable UI
│   │   ├── Header.tsx              # frosted glass nav + dropdowns + mobile drawer
│   │   ├── Footer.tsx  Logo.tsx  Icon.tsx  Btn.tsx
│   │   ├── BootScreen.tsx          # cyberpunk pre-boot loader
│   │   ├── Cursor.tsx              # custom lime dot + crimson-swell ring cursor
│   │   ├── Ticker.tsx              # crimson hazard marquee
│   │   ├── AudioToggle.tsx         # WebAudio luxury dark pad (opt-in)
│   │   ├── ScrollUI.tsx            # scroll progress, back-to-top, parallax
│   │   ├── HeroArt.tsx             # typed terminal, skyline, rings, labs rail
│   │   ├── Reveal.tsx              # scroll reveals, stagger, word split, counters
│   │   ├── Blocks.tsx              # PageHero, Flow, Callout, CheckGrid, IconChip
│   │   ├── Cards.tsx               # service / course / article cards (3D tilt)
│   │   ├── Accordion.tsx  Forms.tsx (business + student)  BlogFilter.tsx
│   │   └── ContactPage.tsx         # tabbed enquiry page (URL-param aware)
│   ├── lib/
│   │   ├── data.ts                 # all site content (services, courses, FAQs,
│   │   │                           #   articles, contact channels, ticker…)
│   │   └── icons.ts                # inline SVG icon library
│   └── fonts/                      # self-hosted WOFF2 (Inter, Sora, JetBrains
│                                   #   Mono, Space Grotesk — latin)
├── package.json  next.config.ts  tsconfig.json
├── postcss.config.mjs  eslint.config.mjs
└── README.md
```

---

## The CRIMSON × LIME experience

| Element | Behavior |
| --- | --- |
| Custom loading screen | pulsing lime logo, gradient progress bar and boot status ("Initializing → Loading modules → Verifying scope → Authorized"); ~1.2s, skipped under `prefers-reduced-motion` |
| Intro gate | **Removed on user request** — visitors reach content immediately; no overlay, no scroll-lock, no session storage |
| Custom futuristic cursor | lime dot + lerped trailing ring that swells crimson over interactive elements; auto-disabled on touch, small screens and reduced-motion |
| Ambient audio | pure **WebAudio** luxury dark pad (A1 root + minor third + fifth + shimmer octave, slow detune drift), generated on the fly — no audio files, opt-in only, persistent `Audio: on/off` toggle (icon-only pill on phones) |
| Cinematic hero | animated gradient headline (electric lime → emerald → crimson) with holographic glitch flicker, three counter-rotating holo rings (lime/crimson/emerald) behind the glass terminal, parallax futuristic skyline with lime/crimson windows and crimson beacon spires, atmospheric fog, scanline sweep, cursor spotlight |
| Warning ticker | looping crimson authorized-testing notices above the header (pauses on hover) |
| Terminal status bar | `reccam_03 // darkroom`, blinking REC dot, unstable-signal flavor |
| Typed terminal | hero console types authorization-verification lines live |
| Motion system | staggered grid reveals, word-split headline entrances, count-up stats, magnetic CTAs, 3D tilt cards with lime pointer shine, drag-to-scroll labs rail, single-rAF parallax + scroll progress |
| Typography | Sora display · Inter body · JetBrains Mono for terminal/labels · Space Grotesk supporting |

All effects respect `prefers-reduced-motion`; glass effects drop to solid panels on mobile GPUs.

## Content & routes (39 generated)

- **Home** — hero, trust strip, two-doors side cards, who-we-are, six-way arsenal, statement marquee, academy levels, stats band, why-choose, business/student workflows, practical-labs rail, team teaser, blog teaser, CTA band
- **About** (mission/vision, values, two journeys, responsible principles) · **Team** (consent-based profiles policy) · **FAQ** (11 accordions: 5 business + 6 student)
- **Services index + 6 detail pages** — overview, problems, scope, methodology, deliverables, engagement requirements, FAQs, enquiry form with the service pre-selected
- **Academy index + 4 course pages** — objectives, audience, 12-module syllabus tables, tools, safety note, projects, TBC logistics, instructor/certificate policy, FAQs, pre-selected enquiry form
- **Blog index** (category filter) + **12 article pages** with related guides
- **Contact** — tabbed business/student forms, validation with per-field errors, success panel with `CDR-B/S-YYYY-NNNN` reference, direct channels (email ×2, phones ×2, WhatsApp, LinkedIn, Instagram)
- **Get Started** · **Privacy Policy** · **Terms** · **Cookie Policy** · **custom 404**
- `sitemap.xml` (34 URLs) and `robots.txt` generated at build

Fees/duration/mode remain **"to be confirmed"** — the site never publishes unconfirmed values (honest TBC chips), and team profiles are published only with consent.

## Accessibility & performance

- Semantic landmarks, skip link, `aria-expanded`/`aria-selected`/`aria-pressed` states, keyboard-operable menus and accordions
- Focus-visible lime outlines; WCAG AA contrast verified across the palette (same 41-pair audit as the design system)
- Every route is statically prerendered (SSG) — ~119 kB first-load JS shared
- Self-hosted fonts: zero third-party requests at runtime
- Reduced-motion support for every animation; mobile performance guards

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (static generation) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (next/core-web-vitals + TS) |

---

© CyberDarkRoom — A Cybersecurity Services & Professional Training Company.
#   C y b e r - d a r k - r o o m  
 