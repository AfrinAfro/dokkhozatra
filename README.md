# Dokkhozatra (দক্ষযাত্রা)

**আজকের শিক্ষা, আগামীর সক্ষমতা** | *Today's Education, Tomorrow's Capability*  
**দক্ষতা থেকে কর্মসংস্থান** | *Skills to Employment*

Official web application for **Dokkhozatra (দক্ষযাত্রা)** — Bangladesh's first Practical Learning Education System operating as a non-profit social enterprise.

## Architecture & Easy Updates
- **Media & Photo Slots:** `src/data/siteMedia.js` — Drop your real photos into `public/images/` and paste the filename (e.g. `'/images/hero-workshop.jpg'`) into the corresponding `src` field. Aspect-ratio-locked editorial placeholders automatically swap to your real photos.
- **All Copy, Team, Tracks & Testimonials:** `src/data/siteContent.ts`
- **Routes:** `/` (Landing Page) and `/apply` (Full 10-field Join Dokkhozatra Application Page)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run typecheck
npm run build
```

## Deployment
Configured for zero-lock-in deployment via **GitHub → Vercel** (`vercel.json` included with `/apply` rewrite, asset caching, and security headers) with canonical SEO (`https://www.dokkhozatra.com/`), `public/robots.txt`, and `public/sitemap.xml`.
