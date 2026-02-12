# Kiran Copper House Mobile Shop Website

Production-ready website built with React + Vite + Tailwind CSS + Framer Motion.

## Features
- Multi-page routes: Home, About, Products, Services, Gallery, Contact
- WhatsApp + Click-to-call integrations
- Netlify Forms enabled contact form
- SEO meta tags + JSON-LD structured data
- Gallery lightbox and Instagram grid
- Product filtering and services details

## Local Development
```
npm install
npm run dev
```

## Build
```
npm run build
npm run preview
```

## Replace Placeholders
- Logo: `public/images/logo-placeholder.svg`
- Owner photo: `public/images/owner-placeholder.svg`
- Hero image: `public/images/hero-placeholder.svg`
- Instagram images: `public/images/instagram-placeholder.svg`
- Product images: `public/images/phone-placeholder.svg`

## Update Business Details
- `src/data/site.js` (address, landmark, map pin, facebook link)
- `index.html` JSON-LD block and canonical URL
- `public/sitemap.xml` and `public/robots.txt`

## Netlify
`netlify.toml` is included. Publish directory: `dist`.

## Environment Variables
- `VITE_GOOGLE_ANALYTICS_ID` (optional)
- `VITE_FACEBOOK_PIXEL_ID` (optional)
