# InvestoXpert Homepage — Frontend Assignment

A responsive implementation of the **InvestoXpert** homepage built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens in `app/globals.css`)
- **Typography:** `Poppins`, `Inter`, `Manrope`, `Geist`, and `Geist_Mono` loaded via `next/font/google`

---

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**
   ```bash
   npm run build
   npm run start
   ```

4. **Typecheck & Lint**
   ```bash
   npx tsc --noEmit
   npx eslint app components/home lib
   ```

---

## Implementation Approach

### 1. Server-Side Rendering (SSR) & Next.js App Router
- **Server Components by Default:** `app/page.tsx` and non-interactive sections (`TrustedDevelopersBar`, `ExploreMarketsSection`, `AwardsSection`, `ConsultationBanner`, `WhyTrustSection`, `PresenceSection`, `PastEventsSection`, `InvestmentJourneySection`, `CoreValuesSection`, `ConnectionBanner`, and `Footer`) are **React Server Components (RSCs)**. They render on the server without shipping unnecessary component JavaScript to the client, improving First Contentful Paint (FCP) and SEO.
- **Minimal Client Boundaries (`"use client"`):** Only sections requiring browser state or interactivity are marked `"use client"`:
  - `HeroSection` — 3-second background image slideshow, `Buy` / `Rent` / `AI` search tabs, and property-type dropdown.
  - `FeaturedProjectsSection` — Category filter pills (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under construction`).
  - `MarketIntelligenceSection` — Carousel prev/next controls.
  - `VideoTestimonialsSection` — Active story switcher and dot navigation.
  - `FaqSection` — Interactive FAQ accordion.

### 2. Design Fidelity & Asset Management
- **Typography & Tokens:** `app/layout.tsx` configures Google Fonts with CSS variables, and `app/globals.css` maps `--font-sans`, `--font-poppins`, `--font-inter`, `--font-manrope`, and the brand accent `#e51a4b`.
- **Self-Hosted Assets:** All images, developer logos, and SVG icons from the Figma design are stored locally in `public/figma/` and referenced from typed data structures in `lib/homepage-data.ts`.

### 3. Responsive Design
- Mobile-first grid and flex layouts adapt across **mobile**, **tablet** (`sm:`, `md:`), and **desktop** (`lg:`, `xl:`) viewports within a `1440px` max-width container.
- Sections with complex desktop compositions—such as `ConsultationBanner` (full-bleed banner on desktop, crisp overlaid text + CTA on mobile/tablet) and `InvestmentJourneySection` (6-step alternating timeline with a center connector on desktop, stacked cards on mobile)—adapt cleanly without horizontal overflow.
