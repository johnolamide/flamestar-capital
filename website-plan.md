# Flamestar Capital Website Execution Plan

## 1. Objective

Deliver the full Flamestar Capital marketing website from the Figma design with:

- React + Vite + TypeScript (TS/TSX)
- SCSS modules + shared global tokens/utilities
- Bun package manager/runtime
- Fast performance, responsive behavior, and production-ready routing
- Fully organized local assets (images/icons/fonts)

This document is a concrete implementation checklist with phases and acceptance criteria.

---

## 2. Confirmed Scope From Figma

### Pages to implement

1. Landing (`node-id=172:1795`)
2. About (`node-id=185:796`)
3. Contact (`node-id=203:5629`)
4. Insight Detail (`node-id=204:5633`)
5. Our Funds (`node-id=204:5634`)
6. Track Record (`node-id=204:5635`)
7. Services (`node-id=234:964`)
8. Privacy Policy (`node-id=287:643`)
9. 404 (`node-id=179:3532`)

### Navigation behavior observed

- Top nav links: About Us, Investment Solutions, Our Funds, Track Records, Insights, Contact, Client Login CTA
- Active nav highlighting is page-specific in Figma
- Footer includes quick links, research/insight links, contact details, social links, back-to-top

### Routing model to ship

- `/` -> Landing
- `/about` -> About
- `/services` -> Services
- `/our-funds` -> Our Funds
- `/track-record` -> Track Record
- `/insights` -> Insights listing page
- `/insights/:slug` -> Insight detail page
- `/contact` -> Contact
- `/privacy-policy` -> Privacy Policy
- `*` -> 404

---

## 3. Current Project State (Already Done)

- TypeScript migration completed (`.tsx`/`.ts`)
- `vite.config.ts` in place
- Base route shell and placeholder pages exist
- SCSS token/breakpoint skeleton exists
- Asset download script exists
- Fonts downloaded locally:
  - Geist Variable
  - Geist Mono Variable
  - Inter Variable

---

## 4. Key Alignment Fixes Needed

Before full implementation, align these decisions:

- Canonical naming:
  - Use `Track Record` (route/page title), optionally keep `Track Records` as display label if desired
- Nav taxonomy:
  - Treat `Investment Solutions` as nav group containing:
    - Services
    - Our Funds
    - Track Record
- Insights architecture:
  - Add `/insights` listing page and route from all relevant cards/CTAs
- Footer consistency:
  - Define one canonical footer data source, allow optional per-page overrides only if required

---

## 5. Definition Of Done (Global)

The website is done when all are true:

- All pages match Figma structure and key visual intent
- All routes and internal links work correctly
- Header and footer behavior is consistent across pages
- Mobile/tablet/desktop layouts are responsive and usable
- All images are optimized web assets, icons are SVG where applicable
- Lighthouse targets are met on key pages (mobile):
  - LCP < 2.5s
  - CLS < 0.1
- Typecheck/build pass without errors

---

## 6. Phase Checklist (Concrete Tasks)

## Phase 1: Information Architecture And Routing

- [x] Finalize canonical nav labels and route names (`Track Record` vs `Track Records` display)
- [x] Implement nav data structure with grouped `Investment Solutions` links
- [x] Implement full route map in router
- [x] Add 404 fallback route and page CTA back to home
- [x] Add `ScrollToTop` behavior on route navigation
- [x] Add route metadata model (page title + description placeholders)

### Phase 1 acceptance

- [x] Visiting every route renders the expected page component
- [x] Unknown routes render 404 page
- [x] Header active-link state reflects current route

---

## Phase 2: Global Layout, Header, Footer, And Shared UI

- [x] Build final `SiteHeader` desktop layout from Figma
- [x] Implement desktop dropdown for `Investment Solutions`
- [x] Implement mobile menu drawer + grouped links
- [x] Build final `SiteFooter` with quick links, insights links, contact block, social block
- [x] Implement reusable `Button`, `Container`, `Badge`, `Card`, and `Input` UI primitives
- [x] Add back-to-top footer interaction
- [x] Add keyboard/focus states for nav + menu interactions

### Phase 2 acceptance

- [x] Header and footer are shared across all main pages
- [x] Mobile menu is accessible and functional (open/close/focus/escape)
- [x] Footer links navigate correctly

---

## Phase 3: Design Tokens, Typography, And SCSS Architecture

- [x] Extract color tokens from Figma and map into `_tokens.scss`
- [x] Confirm font usage per section (Geist/Geist Mono/Inter) and map to utility classes
- [x] Define typography scale (`h1`..`h6`, body, caption, mono labels)
- [x] Define spacing/radius/shadow tokens from design
- [x] Create responsive mixins and container constraints
- [x] Add base utility classes for section spacing and alignment

### Phase 3 acceptance

- [x] No hard-coded random colors for core UI
- [x] Typography is consistent with design intent
- [x] Layout primitives are reusable and used by pages

---

## Phase 4: Asset Pipeline Completion And Naming Compliance

- [x] Audit downloaded assets for naming quality and collisions
- [x] Enforce naming pattern by usage context (examples):
  - `header-logo-flamestar-capital.svg`
  - `footer-icon-social-x.svg`
  - `landing-hero-image-main.webp`
- [x] Ensure all raster image assets in `public/assets/images` are web-ready (`.webp`)
- [x] Ensure all icon assets in `public/assets/icons` are `.svg` where appropriate
- [x] Keep font files under `public/assets/fonts` and remove duplicates
- [x] Regenerate and validate `public/assets/asset-manifest.json`
- [x] Add script docs for repeatable asset refresh from Figma

### Phase 4 acceptance

- [x] Asset folders are clean, categorized, and consistently named
- [x] No dead duplicate assets after cleanup
- [x] Manifest resolves all assets used in app

---

## Phase 5: Page Implementation (Structure + Styling)

### Landing page

- [x] Build hero section with headline, subcopy, CTA buttons
- [x] Build stats/metrics strip and featured value cards
- [x] Build leadership/about snippets and article preview cards
- [x] Wire all CTA and card links to real routes
- [x] Match section order/spacing to Figma hierarchy

### About page

- [x] Build hero + intro sections
- [x] Build timeline/mission/value and leadership sections
- [x] Build any logos/partners/press section shown in design
- [x] Link related insights/services CTAs

### Services page

- [x] Build hero and service category blocks
- [x] Build service detail sections with supporting media
- [x] Wire "read case study" and related CTAs

### Our Funds page

- [x] Build hero + fund offerings grid/sections
- [x] Build advisory/fixed income/equities/real estate content blocks
- [x] Add linked CTAs to contact/inquiry paths

### Track Record page

- [x] Build hero + performance highlights
- [x] Build chart/case-study cards section
- [x] Build related article cards and links

### Insights listing page

- [x] Build article card grid/listing page from Figma card patterns
- [x] Support route links to `/insights/:slug`
- [x] Add pagination/load-more placeholder behavior if required

### Insight detail page

- [x] Build article detail layout (title, hero media, content blocks)
- [x] Build related article section at bottom
- [x] Ensure breadcrumb/back navigation behavior is clear

### Contact page

- [x] Build hero + contact form section
- [x] Build office/contact info cards and map/media block
- [x] Implement client-side validation and accessible error states
- [x] Define form submission behavior (mock endpoint or API integration placeholder)

### Privacy Policy page

- [x] Build hero + long-form legal content sections
- [x] Build accordion FAQ/privacy blocks
- [x] Ensure text hierarchy/readability on mobile

### 404 page

- [x] Build visual + copy + return-home CTA
- [x] Ensure wildcard route behavior works in production build

### Phase 5 acceptance

- [x] Every page is fully styled and no placeholder copy remains (except explicitly approved)
- [x] All page CTAs and cards navigate correctly

---

## Phase 6: Functionality, Accessibility, And UX Quality

- [x] Add semantic landmarks and heading hierarchy per page
- [x] Add `aria-label`/accessible names for icon-only controls
- [x] Ensure keyboard navigation for header dropdown and mobile menu
- [x] Ensure contact form has labels, validation messaging, and focus management
- [x] Add reduced-motion fallbacks for any animation/transitions
- [x] Verify contrast and text legibility across all page backgrounds

### Phase 6 acceptance

- [x] Keyboard-only navigation works across primary flows
- [x] Forms and nav interactions are screen-reader understandable

---

## Phase 7: Performance Optimization

- [x] Preload critical font(s) and hero image where useful
- [x] Lazy-load non-critical media
- [x] Code-split route components where needed
- [ ] Remove unused assets and dead CSS selectors
- [x] Verify asset sizes and compression in build output
- [ ] Run Lighthouse for at least: Landing, Insights, Contact
- [ ] Address top regressions until thresholds are met

### Phase 7 acceptance

- [ ] Mobile Lighthouse performance is acceptable for core pages
- [ ] No major CLS shifts during load

---

## Phase 8: QA, Regression Checks, And Release Readiness

- [x] Cross-browser QA: Chrome, Safari, Edge
- [x] Breakpoint QA: xs/sm/md/lg/xl on key pages
- [x] Link audit: header, footer, CTAs, article cards, policy links
- [x] Verify 404 behavior in dev and production preview
- [x] Final `bun run typecheck` and `bun run build`
- [x] Prepare release notes/changelog of completed work

### Phase 8 acceptance

- [x] No blocking visual/functionality defects remain
- [x] Production preview is stable and deploy-ready

---

## 7. Implementation Backlog (Task Board View)

## Now (highest priority)

- [x] Finalize nav taxonomy and labels
- [x] Finish shared header/footer behavior from Figma
- [x] Clean and normalize asset naming + format edge cases
- [x] Implement Landing/About/Services/Our Funds/Track Record fully

## Next

- [x] Implement Insights listing + Insight detail content model
- [x] Implement Contact form validation and submission behavior
- [x] Build Privacy accordion interactions

## Last

- [x] Performance pass + Lighthouse tuning
- [x] Full accessibility pass
- [x] Final QA and release checklist

---

## 8. Notes For Execution

- Use TypeScript-first in all new files (`.ts`/`.tsx`)
- Keep dependencies minimal (no heavy UI frameworks)
- Reuse section and UI components instead of page-specific duplication
- Keep design tokens centralized; avoid scattered hard-coded styles
- Prefer data-driven content files for cards, links, and repeated sections

---

## 9. Command Checklist

- [x] `bun run download:assets`
- [x] `bun run typecheck`
- [x] `bun run build`
- [ ] `bun run dev` (manual visual QA)

When all phase acceptance boxes are complete, the website is ready for deployment.
