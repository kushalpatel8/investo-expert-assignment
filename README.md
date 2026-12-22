# InvestoXpert Homepage — Frontend Development Assignment

A responsive, production-ready implementation of the **InvestoXpert** homepage built from the Figma design using **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
- **Language:** TypeScript `^5` & React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` with `@theme inline` tokens in `app/globals.css`
- **Icons:** `lucide-react` + exported Figma SVG icons
- **Fonts:** `Poppins`, `Inter`, `Manrope`, `Geist`, and `Geist_Mono` self-hosted via `next/font/google`

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 imports & CSS theme tokens (--color-brand, font variables)
│   ├── icon.svg             # InvestoXpert brand favicon (replaces default Next.js icon)
│   ├── layout.tsx           # Root layout, Google Fonts setup, and SEO metadata
│   └── page.tsx             # Server Component composing all 16 homepage sections
├── components/
│   └── home/
│       ├── HeroSection.tsx              # Client: 3s background slideshow, Buy/Rent/AI tabs, search bar
│       ├── TrustedDevelopersBar.tsx     # Server: Partner developer logos strip
│       ├── FeaturedProjectsSection.tsx  # Client: Interactive category filters & project cards
│       ├── ExploreMarketsSection.tsx    # Server: Fastest growing real estate markets in India
│       ├── MarketIntelligenceSection.tsx# Client: 2x2 insights grid with carousel controls
│       ├── AwardsSection.tsx            # Server: Awards & media coverage cards
│       ├── ConsultationBanner.tsx       # Server: Responsive consultation banner (desktop & mobile)
│       ├── WhyTrustSection.tsx          # Server: 4 trust pillars with pastel icon badges
│       ├── PresenceSection.tsx          # Server: 8 office/experience centre cards + stats bar
│       ├── VideoTestimonialsSection.tsx # Client: Interactive video story player & sidebar
│       ├── PastEventsSection.tsx        # Server: Past events gallery
│       ├── InvestmentJourneySection.tsx # Server: 6-step alternating investment timeline
│       ├── CoreValuesSection.tsx        # Server: Team photo + 4-column values card
│       ├── ConnectionBanner.tsx         # Server: "Your dream home is just one connection away" CTA
│       ├── FaqSection.tsx               # Client: Conversation CTA + interactive FAQ accordion
│       └── Footer.tsx                   # Server: Brand summary, Noida HQ address, and links
├── lib/
│   └── homepage-data.ts     # Typed content & local asset paths for all homepage sections
└── public/
    └── figma/               # Self-hosted PNG & SVG assets exported from Figma
```

---

## Setup & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

3. **Create a production build & run**
   ```bash
   npm run build
   npm run start
   ```

4. **Run TypeScript & ESLint checks**
   ```bash
   npx tsc --noEmit
   npx eslint app components/home lib
   ```

---

## Implementation Approach

### 1. Server-Side Rendering (SSR) & Next.js App Router
- **Server Components by Default:** In the Next.js App Router (`app/`), components are **React Server Components (RSCs)** unless marked `"use client"`. `app/page.tsx` and 11 static/presentational sections render entirely on the server into HTML with zero component JavaScript shipped to the browser—improving **First Contentful Paint (FCP)**, **Largest Contentful Paint (LCP)**, and **SEO**.
- **Isolated Client Boundaries (`"use client"`):** Interactive UI is isolated into small client components so the rest of the tree remains server-rendered:
  - `HeroSection` — `useEffect` + `setInterval` 3-second crossfading slideshow across 6 hero backgrounds, `Buy` / `Rent` / `AI` tab switching, property-type dropdown (`Residential`, `Commercial`, `Plots`, `Luxury Villas`), and search form submission.
  - `FeaturedProjectsSection` — Client-side category filtering (`Newest`, `Highest ROI`, `Luxury`, `Ready To Move`, `Under construction`).
  - `MarketIntelligenceSection` — Carousel rotation controls for market insight cards.
  - `VideoTestimonialsSection` — Interactive featured testimonial switcher and pagination dots.
  - `FaqSection` — Expandable/collapsible FAQ accordion.
- **Prerendering & Scalability:** `npm run build` statically prerenders `/` at build time for instant edge/CDN delivery. If backed by a live CMS or property API, individual Server Components can seamlessly opt into dynamic SSR (`cookies()`, `headers()`, or `cache: "no-store"`) or Incremental Static Regeneration (ISR) without rewriting the component tree.

### 2. Visual Accuracy & Asset Management
- **Typography:** `app/layout.tsx` loads `Poppins`, `Inter`, `Manrope`, `Geist`, and `Geist_Mono` via `next/font/google` (eliminating external layout shift), and `app/globals.css` wires them into Tailwind v4 via `@theme inline`.
- **Self-Hosted Assets:** All images, developer logos, and SVG icons from Figma are stored locally in `public/figma/` and referenced from typed data structures in `lib/homepage-data.ts`—avoiding expiring remote URLs.
- **Site Icon:** `app/icon.svg` provides the 4-color InvestoXpert brand emblem as the browser tab favicon.

### 3. Responsiveness (Desktop, Tablet & Mobile)
- **Breakpoints:** Uses Tailwind's mobile-first responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) inside a `max-w-[1440px]` layout container with `overflow-x-hidden` on `<body>` to prevent horizontal scroll.
- **Adaptive Layouts:**
  - **Hero:** Responsive height (`min-h-[540px]` on mobile up to `680px` on `xl:`), `object-top` subject framing, and stacked-to-row search bar.
  - **Grids:** Project, market, office, and value cards adapt from `1` column on mobile to `2` columns on tablet (`sm:`) and `4`/`5` columns on desktop (`lg:`).
  - **Consultation Banner:** Renders the full Figma banner on desktop (`lg:block`) and switches to crisp, wrapping HTML copy with a `#e51a4b` CTA over a blurred backdrop on mobile/tablet (`lg:hidden`) so text is never cropped.
  - **Investment Journey:** Displays a 6-step alternating timeline with a center vertical line on desktop and a clean stacked layout on mobile/tablet.
