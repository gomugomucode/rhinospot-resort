# Rhino Spot Resort

Responsive, ten-page Next.js website by YarshaByte, designed around the resort's actual machan towers, wildlife, accommodation and dining.

## Local development

Node.js 22.13+ (prefer current LTS for the TypeScript tests). Run:

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Routes: /, /about, /stay, /experiences, /dining, /events, /packages, /gallery, /contact, /booking. Also includes a privacy policy, 404, robots and sitemap.

The booking and event forms validate data locally and create a WhatsApp message for the visitor to send. There is no booking database, payment flow or fake availability.

## Review and launch

Production indexing was approved on 2026-12-27 for https://rhinospot-resort.vercel.app/. Vercel production builds are indexable by default; preview and local builds stay non-indexable. Set SITE_INDEXABLE=0 to pause indexing or SITE_URL to a new verified HTTPS origin if the domain changes. Keep Vercel system environment variables enabled. Use Vercel access protection for private previews; noindex is not access protection. See `docs/SEO.md` and `docs/OWNER_REVIEW.md`.

**Media:** All images in public/media are real, sourced from the official Facebook page and an owner-posted Google Maps photo with owner reuse permission confirmed by the requester. See docs/media-manifest.json. The MIT license applies to the software only, not the resort logo, photographs, trademarks or third-party media. Video cards link to the official reels rather than downloading social media audio. Google Maps directions and a click-to-load embedded map are provided; an owner-uploaded Maps thumbnail is displayed on the contact page. The same machan nighttime scene was verified on both Maps and Facebook.
