# The Brand Pulse — Agency Website

> **Build. Brand. Scale.** — Production-ready Next.js 14 agency website.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript 5**
- Pure CSS (no Tailwind or CSS-in-JS frameworks)
- Zero runtime dependencies beyond Next.js

## 📁 Project Structure

```
brand-pulse/
├── app/
│   ├── layout.tsx       # Root layout, SEO metadata, JSON-LD
│   ├── page.tsx         # Homepage (orchestrates all sections)
│   ├── globals.css      # Design system — tokens, typography, utils
│   ├── not-found.tsx    # Custom 404 page
│   ├── sitemap.ts       # Auto-generated sitemap
│   └── robots.ts        # robots.txt
├── components/
│   ├── Cursor.tsx       # Custom cursor (desktop-only)
│   ├── Nav.tsx          # Sticky nav + mobile hamburger menu
│   ├── Hero.tsx         # Hero with animated headline
│   ├── Ticker.tsx       # Infinite marquee
│   ├── TwoPaths.tsx     # Build vs Scale section
│   ├── Services.tsx     # 6-service grid
│   ├── Process.tsx      # 5-step process timeline
│   ├── Work.tsx         # Case studies / results
│   ├── Testimonials.tsx # Client testimonials carousel
│   ├── About.tsx        # About section
│   ├── WhyUs.tsx        # 4 differentiators
│   ├── CTA.tsx          # Red CTA banner
│   ├── FAQ.tsx          # Accordion FAQ
│   ├── Contact.tsx      # Contact form with validation
│   ├── Footer.tsx       # Full footer
│   └── FloatingCTA.tsx  # Floating action button
├── hooks/
│   └── useInView.ts     # Intersection Observer hook
├── lib/
│   └── data.ts          # All site copy & data (single source of truth)
└── public/
    └── site.webmanifest
```

## ⚙️ Configuration

### Update Brand Info
Edit `lib/data.ts` — all copy, testimonials, case studies, and site metadata live here.

### SEO
- Update `SITE.url` in `lib/data.ts` to your production domain
- Add Google verification token in `app/layout.tsx`
- Replace `/og-image.jpg` in `/public` (1200×630px recommended)
- Replace favicon files in `/public`

### Contact Form
The form in `Contact.tsx` currently simulates a submission. To wire it to a real backend:
- **Resend** (recommended): `https://resend.com`
- **Formspree**: `https://formspree.io`
- **Custom API Route**: Create `app/api/contact/route.ts`

## 🌐 Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or push to GitHub and import at [vercel.com/new](https://vercel.com/new).

## 🌐 Deploying to Netlify

```bash
# Build command: npm run build
# Publish directory: .next
# Node version: 18+
```

Or connect your GitHub repo at [netlify.com](https://netlify.com).

## ✅ Pre-Launch Checklist

- [ ] Update `SITE.url`, `SITE.email`, social links in `lib/data.ts`
- [ ] Replace placeholder testimonials and case studies with real ones
- [ ] Add `/public/og-image.jpg` (1200×630px)
- [ ] Add `/public/favicon.ico` and icon files
- [ ] Wire contact form to real email service
- [ ] Add Google Analytics / Plausible snippet
- [ ] Add Google Search Console verification
- [ ] Test mobile on real devices
- [ ] Run Lighthouse audit (target: 90+ across all categories)

## 📄 License

Private. All rights reserved — The Brand Pulse.
