<div align="center">

# 🛡️ CyberDarkRoom

### Secure. Defend. Empower.

**Cybersecurity services & professional training company website** — a luxury futuristic **CRIMSON × ACID LIME** cyberpunk experience, fully static and zero-config.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
![Prerendered routes](https://img.shields.io/badge/prerendered_routes-39-B7F36B)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Tech Stack](#tech-stack)
- [Routes & Content](#routes--content)
- [Project Structure](#project-structure)
- [The CRIMSON × LIME Experience](#the-crimson--lime-experience)
- [Configuration](#configuration)
- [Accessibility & Performance](#accessibility--performance)
- [Deployment](#deployment)
- [Scripts](#scripts)

---

## Overview

Built from the *CyberDarkRoom Complete Website Blueprint*, the site pairs a cinematic cyberpunk aesthetic with an honest, consent-first editorial policy:

- **Obsidian/graphite foundations** (~60% dark surfaces) with graphite glassmorphism
- **Acid lime** for primary interactive elements · **crimson** for atmospheric lighting and decorative emphasis · **emerald** as a supporting accent
- **Cinematic hero** with holographic rings, a typed glass terminal and a parallax futuristic skyline
- **Purposeful motion** — a dependency-light CSS/rAF engine at the core, with GSAP 3 and Framer Motion available for extended choreography
- **No intro gate** (removed per request) — visitors land directly on content: no overlay, no scroll-lock, no session storage

## Quick Start

### Prerequisites

- **Node.js 18.18+** (Node 20/22/24 recommended)
- No environment variables, no external services, no database

### Develop

```bash
npm install        # or: npm ci
npm run dev        # → http://localhost:3000
```

### Production

```bash
npm run build      # prerenders all 39 routes
npm start          # → http://localhost:3000
```

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5 · App Router |
| UI | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + hand-built design system (`globals.css`) |
| Motion | CSS/rAF core · GSAP 3 + Framer Motion for extended choreography |
| Fonts | Self-hosted WOFF2 via `next/font/local` — Sora · Inter · JetBrains Mono · Space Grotesk |
| Linting | ESLint 9 (`next/core-web-vitals` + `next/typescript`) |

## Routes & Content

**39 routes prerendered at build time.** All copy lives in [`src/lib/data.ts`](src/lib/data.ts) — edit once and every page, card, FAQ and sitemap entry updates.

| Area | Routes | Highlights |
| --- | --- | --- |
| **Home** | `/` | hero, trust strip, two-doors side cards, who-we-are, six-way arsenal, statement marquee, academy levels, stats band, why-choose, business/student workflows, practical-labs rail, team teaser, blog teaser, CTA band |
| **Services** | `/services` + 6 detail pages | VAPT · Ethical Hacking · Bug Bounty & Security Research · Networking & Infrastructure Security · SOC · Incident Response — each with overview, problems, scope, methodology, deliverables, FAQs and a pre-selected enquiry form |
| **Academy** | `/courses` + 4 course pages | Ethical Hacking · Web VAPT · API Security · SOC L1 With AI — objectives, audience, 12-module syllabus, tools, projects, FAQs, pre-selected enquiry form |
| **Blog** | `/blog` + 12 articles | category filter, related guides |
| **Company** | `/about` · `/team` · `/faq` · `/contact` · `/get-started` | mission/vision & values, consent-based team profiles, 11 FAQ accordions, tabbed business/student forms with per-field validation and `CDR-B/S-YYYY-NNNN` references |
| **Legal** | `/privacy-policy` · `/terms` · `/cookies` | |
| **System** | custom 404 · `sitemap.xml` (34 URLs) · `robots.txt` | generated at build |

> **Editorial policy:** fees, duration and mode stay **"to be confirmed"** — the site never publishes unconfirmed values (honest TBC chips), and team profiles are published only with consent.

## Project Structure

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

## The CRIMSON × LIME Experience

| Element | Behavior |
| --- | --- |
| Custom loading screen | pulsing lime logo, gradient progress bar and boot status ("Initializing → Loading modules → Verifying scope → Authorized"); ~1.2s, skipped under `prefers-reduced-motion` |
| Intro gate | **Removed on request** — visitors reach content immediately; no overlay, no scroll-lock, no session storage |
| Custom futuristic cursor | lime dot + lerped trailing ring that swells crimson over interactive elements; auto-disabled on touch, small screens and reduced-motion |
| Ambient audio | pure **WebAudio** luxury dark pad (A1 root + minor third + fifth + shimmer octave, slow detune drift), generated on the fly — no audio files, opt-in only, persistent `Audio: on/off` toggle (icon-only pill on phones) |
| Cinematic hero | animated gradient headline (electric lime → emerald → crimson) with holographic glitch flicker, three counter-rotating holo rings (lime/crimson/emerald) behind the glass terminal, parallax futuristic skyline with lime/crimson windows and crimson beacon spires, atmospheric fog, scanline sweep, cursor spotlight |
| Warning ticker | looping crimson authorized-testing notices above the header (pauses on hover) |
| Terminal status bar | `reccam_03 // darkroom`, blinking REC dot, unstable-signal flavor |
| Typed terminal | hero console types authorization-verification lines live |
| Motion system | staggered grid reveals, word-split headline entrances, count-up stats, magnetic CTAs, 3D tilt cards with lime pointer shine, drag-to-scroll labs rail, single-rAF parallax + scroll progress |
| Typography | Sora display · Inter body · JetBrains Mono for terminal/labels · Space Grotesk supporting |

All effects respect `prefers-reduced-motion`; glass effects drop to solid panels on mobile GPUs.

## Configuration

No environment variables are required. Two things to review before going live:

| What | Where | Notes |
| --- | --- | --- |
| **Site URL** | `SITE_URL` in [`src/lib/data.ts`](src/lib/data.ts) | placeholder `https://cyberdarkroom.example` — feeds `sitemap.xml`, `robots.txt` and OpenGraph metadata |
| **Site content** | [`src/lib/data.ts`](src/lib/data.ts) | services, courses, articles, FAQs, ticker lines and contact channels (email ×2, phones ×2, WhatsApp, LinkedIn, Instagram) |

## Accessibility & Performance

- Semantic landmarks, skip link, `aria-expanded`/`aria-selected`/`aria-pressed` states, keyboard-operable menus and accordions
- Focus-visible lime outlines; WCAG AA contrast across the palette
- Every route statically prerendered — **102 kB shared first-load JS**, 102–120 kB per route
- Self-hosted fonts: zero third-party requests at runtime
- Reduced-motion support for every animation; mobile performance guards

## Deployment

The site is fully static and deploys anywhere Next.js runs:

- **Vercel** — import the repository; zero configuration needed
- **Any Node host** — `npm run build && npm start`

> Set `SITE_URL` to the production domain **before** building so `sitemap.xml`, `robots.txt` and metadata point at the right origin.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (static generation) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (next/core-web-vitals + TS) |

---

© CyberDarkRoom — A Cybersecurity Services & Professional Training Company.
