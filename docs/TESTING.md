# Testing
Run npm run typecheck, npm test, npm run build. Test built assets and no missing paths. Browser checklist: desktop 1440, tablet 768, mobile 390; menu navigation; collection details opens/closes; virtual claw moves/lands/replays; review next/previous; gallery lightbox close; video toggle; directions and call correct; scroll smooth and pinned section releases; reduced-motion, tab order, focus restoration, no horizontal page overflow. Test keyboard controls, game busy guarding, hit/miss and reset, asset and data completeness.
Performance: lazy photos/videos, WebP, no 3D heavy scene, test under throttling. No production claim without browser QA. Document any failed or unavailable checks.

## Current validation
TypeScript check and Vite production build passed. All 3 game logic tests passed. Bundler warnings: dependency use-client directives and chunk size. Manual browser QA remains pending. Package lock requires registry access.
