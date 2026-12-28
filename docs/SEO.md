# Local SEO and search indexing

Canonical website: https://rhinospot-resort.vercel.app/
Sitemap: https://rhinospot-resort.vercel.app/sitemap.xml
Crawler instructions: https://rhinospot-resort.vercel.app/robots.txt

## Policy
- Production indexing approved 2026-12-27. On Vercel, the system environment VERCEL_ENV=production enables indexing unless SITE_INDEXABLE=0 or an invalid domain is configured.
- Preview/development targets cannot be indexed, even with SITE_INDEXABLE=1. Local builds default to noindex; explicitly set SITE_INDEXABLE=1 only for a published non-Vercel production deployment.
- SITE_URL is optional; the default is the verified production domain. An override must be an HTTPS origin, without a path, credentials, query or fragment. An invalid override disables indexing.
- The same policy controls page metadata, X-Robots-Tag, robots.txt and sitemap.xml.
- The sitemap covers ten content pages and the public privacy policy. It lists real page-related images and the official gallery photographs; it does not falsely describe Facebook links as locally hosted videos or invent modification dates.
- Each route has one canonical URL, unique descriptive metadata and authentic page-specific social preview images. The booking canonical excludes enquiry query parameters.
- Resort and WebSite structured data link the verified business name, address, map coordinates, phone, website, logo, images and official social profiles. Self-serving review ratings, unavailable rates, opening times and unconfirmed amenities are deliberately omitted.

## After launch
1. Verify the URL-prefix property https://rhinospot-resort.vercel.app/ in Google Search Console using the owner's chosen verification method.
2. Submit sitemap.xml and inspect the homepage/important routes. Search Console is separate from enabling crawl access; inclusion or ranking is not guaranteed.
3. Have the owner add the canonical website to the existing Google Business Profile and confirm the public name, address, phone details, category, and hours. Do not create a duplicate listing.
4. Maintain accurate local content, photos and contact data; update SITE_URL and submit the new sitemap if an approved custom domain is adopted.

## Verification on 2026-12-27
- ESLint, TypeScript and 10 unit tests passed.
- Local production build: eleven URLs returned index/follow, unique titles/descriptions, canonical and social metadata, Resort JSON-LD, and no X-Robots-Tag noindex header. Sitemap includes 11 canonical pages and 12 distinct real photographs; unknown routes retain noindex.
- Local preview build with SITE_INDEXABLE=1: all eleven URLs returned noindex/nofollow and X-Robots-Tag; robots disallows crawling and sitemap contains zero URLs.

## Media refresh — 2026-12-28
The sitemap and social metadata now point to the 1280 × 1600 official machan photo, 1600-pixel-long-edge gallery photographs, and the 1200 × 1600 owner-uploaded Maps exterior. The old 720 × 540 cover was removed. All 11 canonical page URLs are unchanged.
