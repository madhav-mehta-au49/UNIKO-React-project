# UNIKO — React website
## Quick demo (no dependency installation)
From the project folder run node serve-dist.mjs and open http://127.0.0.1:5173. The bundled dist is a production build, not a plain HTML mock.
## Development
Node 24 recommended. Run npm install, npm run dev, npm run typecheck, npm test, npm run build. React + Vite + TypeScript + Tailwind CSS, GSAP ScrollTrigger, Lenis, Motion, Embla, Lucide, Manrope Variable. Package versions pinned; lockfile generation requires registry access. Tested with locally available dependencies.
## Docs
Read AGENTS.md and docs/PRD.md, DESIGN_SYSTEM.md, ARCHITECTURE.md, DATABASE.md, SECURITY.md, CODE_STYLE.md, TESTING.md, UX_FLOWS.md, API.md. No e-commerce.
## Verification and limits
TypeScript and production build succeeded; three game logic tests passed. Production bundler reports benign React "use client" directives and a >500KB JS chunk. Browser-level QA still needed. Motion handles confetti because canvas-confetti not locally available; Three.js/Rapier deferred by design, 2.5D sprite animation used. Manrope bundled locally; Fredoka/Caveat unavailable. Source images retain original transparency/edge artifacts and provenance markings. No server-side data or tracking.

## Phase 5 release
See docs/PHASE_5.md. npm run build creates noindex demo output and omits unused films. Set UNIKO_SITE_URL to the approved public root URL before building for production; canonical, social image, robots.txt and sitemap are added automatically. No site has been deployed.
