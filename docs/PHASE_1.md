# Phase 1 — The UNIKO opening experience

Status: implemented; TypeScript, production build and 3 game unit tests passed. Browser visual review is pending because the local server could not be reached from the available in-app browser.

## Original art direction
Cream editorial canvas, teal wordmark and typographic emphasis, pastel blue arched toy theatre, coral accents, butter-yellow brand story. Supplied mascot and toy illustrations retain original art, not derived from a third-party branded component. Manrope is used as the locally bundled font.

## Implementation
- OpeningLoader: session-only spring gift lid, burst and progress bar, animated reveal; reduced-motion skip.
- OpeningNav: floating responsive navigation, active scroll indicator, mobile link menu, Escape close; magnetic primary button.
- OpeningHero: large headline, staggered GSAP entrance, separate plush characters, scroll-parallax exit, cursor-responsive spring scene, rating from supplied listing, clear store/collection CTAs.
- OpeningBrand: rotating-color typography emphasis, marquee and scroll text reveal.
- CSS rules scoped to opening components; later sections untouched.
- GSAP/ScrollTrigger/Lenis remain coordinated with Motion. No new dependency or downloaded component needed.

## Verification
Run npm run typecheck, npm test, npm run build. Visually check 1440/1024/390 viewport, navigation active links, mobile Escape handling, CTA destinations, reduced motion, first-visit and reload, and scrolling into the collections. Pending: browser visual inspection on a reachable local development server. Existing image transparency artifacts remain unresolved.
