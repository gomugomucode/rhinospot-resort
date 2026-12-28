# Performance & SEO audit

Real, owner-approved photographs remain in `public/media` and are indexed in the image sitemap. The build derives 4:3 display crops from these original WebP files; no image generation, upscaling, or replacement of original media occurs. The gallery lightbox retains the full source image.

Lighthouse 12.8.2 measures all 10 main routes in mobile mode and the homepage in desktop mode. The pull request checks a production-mode local build; main-branch runs wait for Vercel's new deployment and test the public canonical URL. The full HTML and JSON reports are attached to GitHub Actions runs. Scores are lab measurements and can vary with device, network, server and cache conditions.

Primary optimizations:
- Defer full booking/event schema and message generation until the homepage or event form is submitted. Keep existing validation and WhatsApp destination.
- Move the static footer out of the client layout and isolate click-to-load Google Maps.
- Disable speculative bulk link prefetching, use optimized local WOFF2 fonts and size-adjusted fallback.
- Pre-encode the most critical hero photos into art-directed AVIF/WebP variants during the build to avoid cold runtime encoding. Serve crop-specific responsive variants, preserve full-resolution lightbox and social images, and avoid a hidden lightbox request.
- Connect each canonical page to the existing verified Resort and WebSite structured data. Validate canonical URLs, production robots, sitemap, and social image relevance.
- Test five viewport widths per route and intercept WhatsApp requests without contacting the resort.

Production measurements are reported separately from local PR tests; compare like-for-like production URLs.
