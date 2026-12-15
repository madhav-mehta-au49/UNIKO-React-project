# Phase 5 — Final quality and release
## Baseline browser QA (latest Phase 4 build)
Chrome user tab at http://127.0.0.1:5173. Desktop CSS viewport 1600×732: one primary heading, all internal anchors resolve, all 19 rendered img elements loaded, no horizontal document overflow. Collection detail open/close, showroom next-photo and close, gift tab switching, testimonial pause/resume, claw catch and reset passed. Google Maps preview rendered; toggle returned to store photo. Call, directions and WhatsApp link destinations inspected; no messages sent. No error/warning entries in available browser logs during these checks.
Responsive viewport override tested: narrow mobile effective CSS size 487×1055 (390×844 physical requested at user's browser zoom) and tablet effective CSS size 775×1062 (620×850 requested). Document widths matched available client widths; mobile nav opened and closed, mobile claw controls and cabinet present, successful catch and reset; tablet two review columns and no heading overflow detected. Viewport override reset.
## Changes
- SEO metadata, local business Store structured data (supplied address/phone only, no invented hours), favicon, non-JavaScript contact fallback.
- Improved direct Google Maps navigation based on observed listing coordinates; Google review link opens the exact supplied place listing. Phone and WhatsApp destinations unchanged.
- Main-content keyboard skip link, accessible dialog title and description, visible focus states, very narrow screen safeguards, lazy-load the gift artwork.
- Original unused promotional videos/poster retained under public/assets in source for future creative work but excluded from release dist by prepare-release script. Approximately 6.38 MB of unused files omitted. Active graphics already optimized WebP; no unrequested lossy conversion.
- Release is noindex/nofollow by default, including robots.txt disallow, because client sign-off and production domain are pending. Set approved site URL in environment for canonical, absolute social image, sitemap and indexable production metadata.
## Production
npm install (one time if not already installed)
npm test
npm run typecheck
npm run build (demo build)
For production in PowerShell, set $env:UNIKO_SITE_URL to approved HTTPS website URL (root hosting), then npm run build. Deploy dist only to approved static host. Do not index unfinished/demo website. Do not deploy until client approval.
## Remaining launch confirmations
- Visual check latest Phase 5 revision on user's browser after git pull; baseline browser tested previous revision.
- Confirm actual WhatsApp registration, exact store hours, official logo/brand ownership, image rights/AI art and map registration with client. Call/WhatsApp links were inspected, not sent or dialled.
- Real production Lighthouse and runtime performance measurements require deployed URL; no score invented. Confirm approved domain and hosting.
- User's clone already contains a matching untracked npm v3 package-lock.json. It was checked read-only and copied to a private temporary project for offline audit; offline npm audit reported zero vulnerabilities, but current registry-backed advisory verification remains pending. Leave the local lockfile intact and commit it from the connected clone before launch.
## Measured release result
- Static production output after excluding unused films: 3,037,879 bytes (about 3.04 MB; this is total delivered build size, not initial page download).
- JavaScript split into cacheable framework (218,747 bytes), animation (130,508 bytes), scrolling (131,361 bytes), entry (60,484 bytes) and runtime chunks. No initial network timing claims made.
- 10 automated tests passed (6 game logic, 4 asset/contact/review/SEO checks); TypeScript and Vite build pass.
- Tested production metadata generation using a local example.invalid URL, verified canonical, sitemap and robots output; restored noindex demo output. No deployment made.
