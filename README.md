# KTB Jewel Palace — Website

Production-ready website for **KTB Jewel Palace**, Raichur's most trusted jewellery showroom.

Built with Next.js 16, TypeScript, Tailwind CSS v4, and Sanity.io CMS.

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
- **Sanity Studio** — Full CMS at `/studio` for non-technical staff
- **SEO** — JSON-LD (LocalBusiness + JewelryStore), dynamic sitemap, robots.txt, Open Graph
- **Analytics** — Google Analytics 4 + Meta Pixel (configurable via env vars)
- **Gold Rate API** — Auto-fetches from DrHint API with 30-min revalidation + manual override
- **Webhook Architecture** — Order status notifications (WhatsApp/SMS provider pluggable)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| CMS | Sanity.io v5 (embedded Studio) |
| Images | next/image with WebP/AVIF |
| Animations | Framer Motion |
| Icons | Lucide React |
| Email | Resend (ready to configure) |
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

# Copy environment variables
cp .env.local.example .env.local
# Edit .env.local with your actual values

# Run development server
npm run dev
```

Visit `http://localhost:3000` for the site and `http://localhost:3000/studio` for the CMS.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID | Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (usually `production`) | Yes |
| `NEXT_PUBLIC_SANITY_API_VERSION` | API version date | Yes |
| `SANITY_API_TOKEN` | Write token for form submissions | Yes |
| `RESEND_API_KEY` | Email notification API key | Optional |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID | Optional |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta/Facebook Pixel ID | Optional |
| `GOLD_RATE_API_URL` | Gold rate API endpoint | Yes (default provided) |

### Sanity Setup

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy the Project ID into `.env.local`
3. Create a write token (Settings → API → Tokens)
4. Visit `/studio` and start adding content

## How to Add a New Product (For Shop Staff)

1. Go to `yoursite.com/studio`
2. Click **💎 Products** in the left sidebar
3. Click the **+ Create** button
4. Fill in:
   - **Product Name** — e.g., "Gold Temple Necklace Set"
   - **Slug** — click "Generate" (auto-creates from name)
   - **Product Images** — upload 2-3 photos
   - **Category** — select from dropdown
   - **Weight** — e.g., "18-22 grams"
   - **Purity** — select (22K, 18K, etc.)
   - **Enquire for Price Only** — check this (recommended)
   - **Featured on Homepage** — check to show on homepage
5. Click **Publish** (green button at bottom)
6. The product appears on the website within minutes

## How to Update Gold Rate

1. Go to `/studio` → **📊 Gold & Silver Rates**
2. Create new entry with today's date and rates
3. Publish — the homepage widget updates automatically

*Note: The website also auto-fetches rates from DrHint API every 30 minutes. Manual entries override the API rate.*

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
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
│   ├── studio/            # Sanity CMS Studio
│   ├── api/               # API routes
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # Reusable UI components
├── lib/                   # Utils, constants
├── sanity/                # CMS config, schemas, queries
└── types/                 # TypeScript interfaces
```

## Webhook Setup (Order Notifications)

When an order status changes in Sanity, a webhook can notify customers:

1. In Sanity → Settings → API → Webhooks, create:
   - **URL:** `https://yoursite.com/api/webhooks/order-status`
   - **Trigger:** On update, filter `_type == "order"`
   - **Projection:** `{ orderId, customerName, phone, status, statusHistory }`

2. The webhook endpoint formats a notification and logs it. Connect your WhatsApp/SMS provider (Twilio, Interakt, etc.) in the route file.

## License

Private — KTB Jewel Palace © 2024
