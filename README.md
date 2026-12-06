# Dokkhozatra (দক্ষযাত্রা)

**আজকের শিক্ষা, আগামীর সক্ষমতা** | *Today's Education, Tomorrow's Capability*  
**দক্ষতা থেকে কর্মসংস্থান** | *Skills to Employment*

Official web application for **Dokkhozatra (দক্ষযাত্রা)**, Bangladesh's first Practical Learning Education System operating as a non-profit social enterprise.

## Tech Stack
- **React + TypeScript + Vite**
- **Tailwind CSS v4**
- **Framer Motion** (smooth spring animations & micro-interactions)
- **Lucide React** (clean iconography)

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

## Easy Content Updates
All copy, bilingual taglines, pathway steps, 7 mission pillars, impact stats, flagship initiatives, and contact links live in a single modular file:
- `src/data/siteData.ts`

To replace gallery/event photography, drop your images into `public/images/` and update the `image` paths inside `INITIATIVES` in `src/data/siteData.ts`.

## Deployment (Zero Platform Lock-In)
Connect this repository to **Vercel**, **Netlify**, or **Cloudflare Pages**:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

SEO canonical (`https://www.dokkhozatra.com/`), Open Graph, Twitter Cards, JSON-LD structured data, `public/robots.txt`, and `public/sitemap.xml` are pre-configured.
