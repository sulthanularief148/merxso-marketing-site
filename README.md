# Merxso — Marketing Site

**Pre-launch marketing website for Merxso, a multi-tenant cloud ERP for accounting, inventory and trade.**

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-13-0055FF)

## Overview

This repository is the public landing page for **Merxso**, a cloud ERP platform positioned for manufacturing, wholesale and retail businesses. It explains the product's modules, its data-integrity guarantees and its customer and supplier portals, and collects early-access interest ahead of launch.

The site is a single, scroll-driven page built with the Next.js App Router and exported as **static HTML** (`output: "export"`), so it can be served from any static host or from Apache with the included `.htaccess`.

## Key features

- **Story-led single page**: hero, product-in-numbers strip, document-flow explainer, module catalogue, "The Core" guarantees, SEO feature section, why-different, portals, integrations, FAQ and closing call-to-action.
- **Module catalogue** covering Accounting (general ledger, financial statements, fiscal period locks, multi-currency), Inventory (FIFO / weighted-average valuation, lots and serials, multi-warehouse bins, landed costs) and Trade (purchasing with three-way match, sales, point of sale, returns).
- **Cinematic motion layer** (`components/cinema/`): split-text reveals, staggered entrances, count-up stats, aurora backgrounds, cursor spotlight cards, marquee, an animated document-chain diagram and a scroll progress bar, built on the `motion` library with lazy-loaded features (`LazyMotion`).
- **Integrations board** that separates what is available now from what is on the roadmap.
- **FAQ driven by data** in `lib/faq.ts`; navigation and footer links in `lib/site-nav.ts`.
- **SEO**: full metadata, Open Graph and Twitter cards, canonical URL and JSON-LD `Organization` + `SoftwareApplication` schema.
- **Waitlist capture**: an email sign-up component used in the hero, closing CTA and footer. It currently stores addresses in the visitor's browser (`localStorage`) only and is ready to be connected to a real endpoint.
- **Pricing module (not yet on the page)**: `components/Pricing.tsx` and `PricingGrid.tsx` render plans from `lib/pricing-grid.json`, with per-market currency (India / Global) and monthly or annual billing.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, static export) |
| UI | React 19, Tailwind CSS 4, lucide-react icons |
| Animation | `motion` (Framer Motion successor) |
| Language | TypeScript 5 |
| Hosting | Static output (`out/`), GitHub Actions deploy branch, Apache `.htaccess` |
| Tooling | ESLint 9 (`eslint-config-next`) |

## Project structure

```
app/
├── layout.tsx            # Metadata, JSON-LD and motion provider
├── page.tsx              # Section order for the landing page
├── globals.css           # Design tokens and base styles
└── cinema.css            # Animation-specific styles
components/
├── Hero.tsx, Modules.tsx, ErpCore.tsx, Portals.tsx, Integrations.tsx, Faq.tsx, ...
├── WaitlistSignup.tsx    # Email capture (localStorage for now)
├── Pricing.tsx, PricingGrid.tsx
└── cinema/               # Reusable motion primitives (SplitReveal, Stagger, CountUp, Spotlight, ...)
lib/
├── faq.ts                # FAQ content
├── site-nav.ts           # Navbar and footer links
├── pricing.ts            # Typed helpers over pricing-grid.json
└── brand.ts              # Brand name
public/.htaccess          # 404 fallback, caching and compression for Apache hosts
.github/workflows/deploy.yml
```

## Getting started

### Prerequisites

- Node.js 20 or newer

### Install and run

```bash
git clone https://github.com/sulthanularief148/merxso-marketing-site.git
cd merxso-marketing-site
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | URL of the Merxso app, used by the pricing "Sign in" and "Start free" links |
| `NEXT_PUBLIC_SITE_URL` | Public origin of this marketing site (reserved for canonical URLs) |

See `.env.example` for placeholder values.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Build and export the static site to `out/` |
| `npm run start` | Start Next.js in production mode on port 3000 |
| `npm run lint` | Run ESLint over the project |

## Deployment

On every push to `main`, the GitHub Actions workflow in `.github/workflows/deploy.yml` installs dependencies, runs `npm run build`, and force-pushes the contents of `out/` to a `deploy` branch, ready to be served by a static host. For Apache hosting, `public/.htaccess` is copied into the export and adds a 404 fallback, long-term caching for static assets and gzip compression.

A multi-stage `Dockerfile` is also included; it expects Next.js standalone output, so switch `output` in `next.config.ts` to `"standalone"` before building the image.

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
