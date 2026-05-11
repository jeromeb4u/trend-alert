# TrendAlert — SPEC.md

## 1. Concept & Vision

TrendAlert is a niche-specific trend intelligence tool for YouTube and TikTok creators. Unlike global trend aggregators that flood creators with noise, TrendAlert lets you define your niche once and receive a curated daily digest of emerging trends within your category — with content angle suggestions and trend age indicators so you can act early, before saturation. The product feel is "your personal trend scout, always watching."

## 2. Design Language

**Aesthetic:** Dark-mode command center. Minimal, alert-focused UI that communicates urgency and precision. Think Bloomberg Terminal meets Vercel's clean dashboard aesthetic.

**Color Palette:**
- Background: `#0f172a` (slate-900)
- Surface: `#1e293b` (slate-800)
- Border: `#334155` (slate-700)
- Primary (alert): `#f59e0b` (amber-500)
- Secondary (urgency): `#ef4444` (red-500)
- Success: `#22c55e` (green-500)
- Text: `#f8fafc` (slate-50)
- Muted: `#94a3b8` (slate-400)

**Typography:** Inter (Google Fonts) — clean, highly legible, modern sans-serif.

**Spatial System:** 8px base grid. Sections use generous padding (py-20 to py-24). Cards use 24px internal padding. Consistent 4px border-radius on small elements, 12px on cards.

**Motion:** Subtle entrance animations (fade-up on scroll). Hover states use scale(1.02) + shadow transitions (200ms ease). No jarring effects.

**Visual Assets:** Lucide React icons. No external images — use CSS gradients and SVG illustrations for visual interest.

## 3. Layout & Structure

**Page Flow:**
1. **NavBar** — sticky, dark surface, logo left, nav links center, CTA buttons right
2. **Hero** — full-width, centered headline + sub-headline + dual CTA + mock dashboard preview
3. **Alert Preview** — dashboard mockup showing niche trends with velocity, age, and content angle
4. **Features Grid** — 6 feature cards in 3x2 grid
5. **How It Works** — 3 horizontal steps with connecting lines
6. **Stats Bar** — 4 numbers across (creators using, trends detected, avg time saved, platforms)
7. **Testimonials** — 3 cards in a row with creator name, handle, quote, and early-bird win
8. **Pricing** — 3-column pricing cards (Free / Starter $9 / Growth $19)
9. **CTA** — centered call to action banner
10. **Footer** — logo, nav links, social links, copyright

**Responsive:** Mobile-first. Grid collapses to 1-col on mobile, 2-col on tablet, 3-col on desktop where applicable. NavBar collapses to hamburger on mobile.

## 4. Features & Interactions

- **NavBar:** Logo (TrendAlert wordmark with alert bell icon), Niches link, Pricing link, Login button (outline), Get Alerts button (amber fill). Sticky with backdrop blur on scroll.
- **Hero:** "Trend alerts built for your niche." headline in large bold text. Sub-headline: "Stop filtering through global noise. Set your niche once and get a daily digest of what's actually trending in your category — with content angles and trend age indicators." Dual CTAs: "Start Free" (amber) and "See How It Works" (ghost). Below: mock dashboard preview card.
- **Alert Preview:** Mock dashboard card showing 4 niche trends, each with: trend name, platform icon (YouTube/TikTok), velocity indicator (up arrow + %), trend age badge ("2h ago", "5h ago"), content angle tip text. Amber border-left accent on highest velocity trend.
- **Features Grid:** 6 cards — Niche-First Trends, Daily Alert Digest, Trend Age Indicator, Content Angle Suggestions, Multi-Platform Coverage, Historical Trend Data. Each card: icon (Lucide), feature name, one-liner description.
- **How It Works:** 3 steps with numbered circles, title, and description. Step 1: "Set Your Niche" → Step 2: "Receive Daily Alerts" → Step 3: "Create First". Connecting dashed line between steps.
- **Stats Bar:** Dark surface band with 4 stats: "12,000+ Creators", "2.4M Trends Detected", "47 min avg saved/day", "YouTube + TikTok"
- **Testimonials:** 3 cards with quote, creator name, handle, and early-bird stat. Example: "Caught the 'AI meal prep' trend 3 days before it went viral — 4 videos, 800K views." — Sarah Chen, @sarahchen_youtube
- **Pricing:** 3 tiers. Free (1 niche, weekly digest), Starter $9/mo (3 niches, daily alerts), Growth $19/mo (unlimited niches, historical data, API access). Starter and Growth have "Most Popular" and "Best Value" badges respectively.
- **CTA Banner:** "Ready to catch trends before they catch you?" with amber "Get Started Free" button.
- **Footer:** Logo + tagline, navigation columns (Product, Company, Legal), social icons (Twitter, YouTube, TikTok).

## 5. Component Inventory

| Component | States | Notes |
|---|---|---|
| NavBar | default, scrolled (backdrop blur) | sticky top-0 |
| Button (primary) | default, hover (scale+shadow), active, disabled | amber bg, dark text |
| Button (ghost) | default, hover (border glow) | transparent, white border |
| Feature Card | default, hover (lift shadow) | surface bg, border |
| Testimonial Card | default, hover | surface bg |
| Pricing Card | default, hover, popular (amber border) | surface bg |
| Stat Item | static | no interactive states |
| Step Item | static | numbered circle + connecting line |

## 6. Technical Approach

**Framework:** Next.js 15 with App Router
**Language:** TypeScript
**Styling:** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme {}` for custom tokens)
**Icons:** Lucide React
**Font:** Inter via next/font/google

**File Structure:**
```
trend-alert/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── NavBar.tsx
    ├── Hero.tsx
    ├── AlertPreview.tsx
    ├── Features.tsx
    ├── HowItWorks.tsx
    ├── Stats.tsx
    ├── Testimonials.tsx
    ├── Pricing.tsx
    ├── CTA.tsx
    └── Footer.tsx
```

**No backend required** — this is a static marketing landing page.

**Deployment:** Vercel via `npx vercel --yes --token <token>`