# Flamestar Capital

![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![SCSS Modules](https://img.shields.io/badge/SCSS_Modules-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.x-000000?style=for-the-badge&logo=bun&logoColor=white)

**A production-ready marketing website for Flamestar Capital Ltd — a Nigerian investment management firm.**

---

## About

**Flamestar Capital Ltd** is a dynamic asset and portfolio management firm focused on delivering superior risk-adjusted returns through structured investment strategies. This repository contains the full marketing website, built from a Figma design system and delivered as a fast, accessible, and responsive React application.

The website covers the company's full public presence — from hero landing sections and fund offerings to team profiles, performance charts, insights articles, and a contact form.

---

## Pages

| Route | Page |
|---|---|
| `/` | Landing — hero, core values, services, track record, leadership, newsroom |
| `/about` | About — mission/vision, stats, team carousel, press recognition |
| `/services` | Services — fixed income, money market, equities detail rows |
| `/our-funds` | Our Funds — fund offerings grid and detail sections |
| `/track-record` | Track Record — animated performance charts, case studies |
| `/insights` | Insights — article listing grid |
| `/insights/:slug` | Insight Detail — article content and related articles |
| `/contact` | Contact — form with validation, office info, map |
| `/privacy-policy` | Privacy Policy — accordion legal sections |
| `*` | 404 — not found page |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev) |
| **Language** | [TypeScript 6](https://www.typescriptlang.org) |
| **Build tool** | [Vite 8](https://vite.dev) |
| **Routing** | [React Router 7](https://reactrouter.com) |
| **Styling** | [SCSS Modules](https://sass-lang.com) + CSS custom properties |
| **Runtime / Package manager** | [Bun](https://bun.sh) |
| **Fonts** | Geist Variable, Geist Mono Variable, Inter Variable (self-hosted) |
| **Icons** | Inline SVG |
| **Images** | `.webp` (optimised), served from `public/assets/images/` |

---

## Project Structure

```
flamestar-capital/
├── public/
│   └── assets/
│       ├── fonts/          # Self-hosted variable fonts (Geist, Inter)
│       ├── icons/          # SVG icons and logo
│       ├── images/         # Optimised .webp images per page
│       └── asset-manifest.json
├── scripts/
│   ├── download-assets.mjs # Fetch assets from Figma
│   ├── optimize-images.mjs # Convert raster assets to .webp
│   └── audit-assets.mjs    # Audit asset naming and duplicates
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── router.tsx      # Route definitions with lazy-loaded pages
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader/  # Sticky nav with Investment Solutions mega-menu
│   │   │   ├── SiteFooter/  # Multi-column footer with social links
│   │   │   ├── MobileMenu/  # Accessible mobile drawer
│   │   │   └── PageShell/   # Layout wrapper with skip-link
│   │   └── ui/
│   │       ├── AnimatedChartCard/  # Scroll-triggered count-up + SVG line chart
│   │       ├── Badge/
│   │       ├── Button/      # primary / ghost / highlight / glass variants
│   │       ├── Container/
│   │       └── Input/       # Accessible form input with error states
│   ├── data/
│   │   ├── navLinks.ts      # Nav structure with Investment Solutions mega-menu
│   │   ├── footerLinks.ts   # Footer column link data
│   │   └── routeMeta.ts     # Page title + description per route
│   ├── pages/               # One folder per route, lazy-loaded
│   ├── styles/
│   │   ├── _tokens.scss     # Design tokens (colors, spacing, radius, shadows)
│   │   ├── _typography.scss # Font-face declarations + type scale
│   │   ├── _breakpoints.scss# Responsive mixins
│   │   ├── _utilities.scss  # Container, section spacing, highlight-label
│   │   └── globals.scss     # Reset + global base styles
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
└── website-plan.md          # Full implementation checklist
```

---

## Key Features

- **Mega-menu navigation** — Investment Solutions dropdown with two-column panel (categories + sub-items)
- **Animated performance charts** — Scroll-triggered count-up numbers with a live-drawing SVG line chart (used on Landing and Track Record pages)
- **Team carousel** — Horizontal scrollable photo carousel with sidebar name list, dot pagination, and prev/next controls
- **Contact form** — Client-side validation, focus management on errors, accessible error announcements
- **Privacy Policy accordion** — Expandable sections with keyboard support
- **Code splitting** — All routes except Landing are lazy-loaded via `React.lazy` + `Suspense`
- **Font preloading** — Critical fonts and hero image preloaded in `<head>`
- **Accessibility** — Skip-to-content link, `aria-current`, `aria-labelledby` on sections, `aria-live` on form feedback, focus-visible rings, `prefers-reduced-motion` support
- **Asset pipeline** — Scripts to download from Figma, optimise to `.webp`, and audit naming

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) `>= 1.0`

### Install

```bash
bun install
```

### Development

```bash
bun run dev
```

### Type check

```bash
bun run typecheck
```

### Production build

```bash
bun run build
```

### Preview production build

```bash
bun run preview
```

---

## Design Source

The website is implemented from a Figma design file. The full node-by-node implementation plan is documented in [`website-plan.md`](./website-plan.md).

---

## License

Private — Flamestar Capital Ltd. All rights reserved.
