# Medicorex / MedCapitalGroup — Site Setup

## Prerequisites
- Node.js 18+ — install from https://nodejs.org/

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Edit .env.local with your Sanity project ID and Resend API key

# 3. Run development server
npm run dev
# → http://localhost:3000

# 4. Build for production
npm run build
npm start
```

## Environment variables (`.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID (from sanity.io) |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name (default: `production`) |
| `RESEND_API_KEY` | Resend API key for form email delivery |
| `CONTACT_EMAIL` | Email address to receive contact form messages |
| `NEXT_PUBLIC_SITE_URL` | Production site URL (for OG tags, sharing) |

## Fonts

Place Gilroy font files in `/public/fonts/`:
- `Gilroy-Regular.woff2` / `.woff`
- `Gilroy-SemiBold.woff2` / `.woff`
- `Gilroy-Bold.woff2` / `.woff`
- `Gilroy-ExtraBold.woff2` / `.woff`
- `Gilroy-Black.woff2` / `.woff`

The site falls back to Inter (loaded via Google Fonts) if Gilroy is absent.

## Logos

Place logo files in `/public/assets/`:
- `logo-medicorex.png` — transparent background, Medicorex logo
- `logo-mcg.png` — transparent background, MedCapitalGroup logo

Update `components/Navbar.tsx` and `components/Footer.tsx` to use `<Image>` with these paths.

## Content

All seed content lives in `/content/*.ts` files:
- `services.ts` — all 4 service areas with sub-services
- `cases.ts` — 4 case studies (2 named, 1 in-progress, 1 NDA)
- `consultants.ts` — Olena Chernenko + 2 placeholder advisors
- `blog.ts` — 2 Founder's Blog posts
- `insights.ts` — 2 Insights articles
- `opportunities.ts` — 2 Opportunity cards
- `testimonials.ts` — 3 testimonials
- `media.ts` — 3 media mentions
- `partners.ts` — 7 partners

## Sanity CMS

```bash
# Install Sanity CLI
npm install -g sanity

# Navigate to sanity folder and init (use existing project ID)
cd sanity
sanity init

# Deploy Sanity Studio
sanity deploy
```

The Sanity schema is in `/sanity/schemas/`. Once deployed, manage content at `your-studio.sanity.studio`.

## Vercel deployment

1. Push to GitHub
2. Connect repo at vercel.com
3. Set environment variables in Vercel dashboard
4. Deploy

The project is Vercel-ready with `next.config.ts` configured for remote images from `cdn.sanity.io`.

## i18n (EN / UK)

Translation strings are in `/messages/en.json` and `/messages/uk.json`.

Currently the site uses static seed content (EN). To fully activate Ukrainian translations:
1. Update the `next.config.ts` next-intl plugin configuration
2. Wrap pages with `useTranslations()` from `next-intl`
3. Add Ukrainian content variants to seed content files or Sanity

## Key routes

| Path | Page |
|---|---|
| `/` | Home |
| `/services` | Services hub |
| `/services/medtech-healthtech-ai` | MedTech service area |
| `/services/[area]/[sub]` | Sub-service pages |
| `/ukraine` | Ukraine / MedCapitalGroup hub |
| `/ukraine/providers` | Providers & investors track |
| `/ukraine/public` | Public healthcare track |
| `/ukraine/for-foreigners` | International players track |
| `/cases` | Cases with filter bar |
| `/cases/[slug]` | Case detail |
| `/consultants` | Team grid |
| `/consultants/[slug]` | Consultant profile |
| `/blog` | Founder's Blog |
| `/blog/[slug]` | Blog post |
| `/insights` | Insights / Publications |
| `/opportunities` | Active opportunities (gated) |
| `/pilots/checkeye` | CheckEye pilot |
| `/pilots/stethophone` | Stethophone pilot |
| `/testimonials` | Client testimonials |
| `/media` | Media mentions |
| `/partnerships` | Partners |
| `/contact` | Contact form |
| `/api/contact` | Contact form API route |
| `/api/opportunity` | Opportunity request API route |
