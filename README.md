# Rhino Spot Resort

Responsive, ten-page Next.js website by YarshaByte, designed around the resort's actual machan towers, wildlife, accommodation and dining.

## Local development

Node.js 20.9+ (prefer current LTS). Run:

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

Default deployments are **non-indexable**. See `docs/OWNER_REVIEW.md` before deployment. Use Vercel access protection for a private preview; noindex is not access protection. Only set SITE_INDEXABLE=1 and a verified HTTPS SITE_URL after approval.

**Media:** All images in public/media are real, sourced from the official Facebook page and an owner-posted Google Maps photo with owner reuse permission confirmed by the requester. See docs/media-manifest.json. The MIT license applies to the software only, not the resort logo, photographs, trademarks or third-party media. Video cards link to the official reels rather than downloading social media audio. Google Maps directions and a click-to-load embedded map are provided; an owner-uploaded Maps thumbnail is displayed on the contact page. The same machan nighttime scene was verified on both Maps and Facebook.
