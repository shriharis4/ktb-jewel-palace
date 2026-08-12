# KTB Jewel Palace — Website

Production-ready website for **KTB Jewel Palace**, Raichur's most trusted jewellery showroom.

Built with Next.js 16, TypeScript, and Tailwind CSS v4. This is a **self-contained static demo** — all content (products, categories, testimonials, gold/silver rates) is hardcoded in `src/lib/`, with no external CMS or database required.

## Features

- **Homepage** — Hero carousel, live gold rate widget, category tiles, featured products, testimonials, Instagram gallery
- **Collections/Catalogue** — Filterable product grid with URL-based filters (shareable links)
- **Product Detail Pages** — Image gallery, enquiry CTAs (WhatsApp + form), related products
- **Gold Savings Schemes** — Scheme tiers, interactive calculator, FAQ accordion
- **Bridal Lookbook** — Pinterest-style masonry grid for wedding jewellery
- **About Us** — Story, values, competitive differentiation
- **Contact** — Google Maps embed, enquiry form with Indian phone validation, click-to-call/WhatsApp
- **Testimonials** — Grid of real review themes from Google reviews
- **SEO** — JSON-LD (LocalBusiness + JewelryStore), dynamic sitemap, robots.txt, Open Graph
- **Gold Rate Widget** — Read live from a Google Sheet the client maintains themselves (in the navbar), with manual fallback if unreachable — see `src/lib/gold-rate.ts`

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Data | Static, hardcoded in `src/lib/` (no CMS/database) |
| Images | next/image with WebP/AVIF, sourced from Unsplash placeholders |
| Animations | Framer Motion |
| Icons | Lucide React |
| Hosting | Vercel (recommended) |

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+

### Setup

```bash
# Clone and install
cd ktb-jewel-palace
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Visit `http://localhost:3000`. No environment variables are required to run the site with the manual fallback rate — see `.env.local.example` and the "Gold/Silver Rate" section below to connect the client's live rate sheet.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOLD_RATE_SHEET_CSV_URL` | Published-to-web CSV URL of the client's Google Sheet with today's gold/silver rate | No — falls back to a manual rate in `src/lib/gold-rate.ts` if unset |

## Gold/Silver Rate — Client-Maintained Google Sheet

The gold and silver rate shown in the navbar is read from a Google Sheet that KTB Jewel Palace staff update themselves — no code changes or redeploys needed.

**One-time setup:**

1. Create a Google Sheet with two columns (label, value):
   ```
   Gold 24K   7250
   Gold 22K   6645
   Silver     230
   Updated    12 Aug 2026
   ```
   (`Gold 22K` is optional — if omitted, it's derived from `Gold 24K` at 91.6% purity.)
2. In the sheet: **File → Share → Publish to web** → select the sheet → format **CSV** → **Publish**.
3. Copy the generated URL and set it as `GOLD_RATE_SHEET_CSV_URL` in `.env.local` (dev) and in your hosting provider's environment variables (production).

**Ongoing use:** whenever the client edits the sheet, the site picks up the change automatically within ~5 minutes (the site's revalidation window — adjustable in `src/lib/gold-rate.ts`). No rebuild or redeploy required.

If the env var isn't set, or the sheet becomes unreachable, the site falls back to the manual rate hardcoded in `src/lib/gold-rate.ts`.

## How to Update Content (Products, Categories, Rates)

Since there is no CMS, content is edited directly in code:

- **Products** — `src/lib/products.ts` (`PRODUCTS` record)
- **Categories, business info, trust badges** — `src/lib/constants.ts`
- **Gold/silver rate** — client-maintained Google Sheet, see "Gold/Silver Rate" section above (manual fallback in `src/lib/gold-rate.ts` if the sheet is ever unreachable)
- **Testimonials** — `src/app/testimonials/page.tsx`

If a CMS-driven workflow (e.g. Sanity.io) is needed later so non-technical staff can manage content without touching code, that would be a follow-on project — it is not part of the current build.

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Pages (App Router)
│   ├── page.tsx           # Homepage
│   ├── collections/       # Catalogue + Product detail
│   ├── schemes/           # Gold savings schemes
│   ├── bridal/            # Bridal lookbook
│   ├── about/             # About us
│   ├── contact/           # Contact + enquiry form
│   ├── testimonials/      # Customer reviews
│   ├── api/               # API routes (enquiry, gold-rate)
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # Reusable UI components
├── lib/                   # Static data, utils, constants
└── types/                 # TypeScript interfaces
```

## Enquiry Form

The `/api/enquiry` route validates and logs submissions to the server console only — there is no database or email/SMS provider connected yet. To capture real leads, persist the request body to a data store and/or send a notification (email/WhatsApp/SMS) from `src/app/api/enquiry/route.ts`.

## License

Private — KTB Jewel Palace © 2024
