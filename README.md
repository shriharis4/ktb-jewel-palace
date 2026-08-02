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
- **Order/Repair Tracking** — Status lookup with visual timeline
- **SEO** — JSON-LD (LocalBusiness + JewelryStore), dynamic sitemap, robots.txt, Open Graph
- **Gold Rate API** — Auto-fetches from DrHint API with 30-min revalidation + manual fallback (silver is manually maintained — see `src/lib/gold-rate.ts`)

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

Visit `http://localhost:3000`. No environment variables are required — see `.env.local.example` for details.

### Environment Variables

None are required to run the site as-is. The only optional variable:

| Variable | Description | Required |
|----------|-------------|----------|
| `GOLD_RATE_API_URL` | Gold rate API endpoint (defaults to the DrHint public feed) | No |

## How to Update Content (Products, Categories, Rates)

Since there is no CMS, content is edited directly in code:

- **Products** — `src/lib/products.ts` (`PRODUCTS` record)
- **Categories, business info, trust badges, order statuses** — `src/lib/constants.ts`
- **Silver rate** — `SILVER_RATE_PER_GRAM` in `src/lib/gold-rate.ts` (update periodically from a trusted source; gold is fetched live)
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
│   ├── track/             # Order tracking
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
