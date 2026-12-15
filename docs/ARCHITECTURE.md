# Architecture
React + Vite + TypeScript SPA using Tailwind CSS 4 and custom CSS. Static hosting; no API, backend or database. GSAP ScrollTrigger + Lenis use one animation clock. React Motion handles component springs, Embla manages review carousel, Lucide icons, canvas-confetti for game wins. Three.js/R3F/Rapier are deferred because supplied transparent assets provide the intended 2.5D visual treatment.
## Structure
src/main.tsx bootstraps app; App.tsx composes reusable section components; data.ts stores typed collection/review/location data; motion.ts owns setup/cleanup; styles.css owns tokens/responsive and animation fallback; public/assets media. docs contains decisions.
## Flow
Browser -> React components -> static local content and asset URLs. Interactive game and dialogs use transient React state. External map/call only when selected. Videos loaded on demand. Build output dist.
## Dependencies
Versions pinned to available, compatible packages. No public API keys. Run npm install then npm run dev/build/typecheck/test. Mobile touch preserves native scrolling. No CMS until requirements confirmed.

## Implementation note
Canvas-confetti was unavailable locally: Motion handles the confetti burst in this build. Manrope variable is bundled; Fredoka/Caveat not installed. Production dist is included, with a tiny local-only preview server.
