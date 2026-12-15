# Phase 3 — Interactive arcade and gifting
## Implementation
- Original cabinet asset framed with a coordinate-aligned SVG chamber, metallic rail, extending cable, articulated claw, separate plush figures.
- Deterministic virtual hit detection; accessible position slider and buttons, visible captured/attempt count, close/lift/deliver/drop sequence, captured plush in prize slot, repeat/reset, celebration. No payment, real prize, chance-based reward or purchase. No new third-party dependency.
- Occasion selector with four tabs: birthday, anniversary, friendship, just because. Each offers illustrative gift artwork, copy and ideas with a store visit CTA; no pricing or availability.
- Removed standalone gift film from page to avoid duplicate video-only section; video retained as project asset.
- Existing Phase 1/2 and Phase 4 sections preserved.
## Acceptance
Check motion and claw alignment on desktop/mobile, move/aim/grab, wrong position retry, all four toys, reset, disabled controls while busy, keyboard slider, reduced motion, gift tabs/keyboard arrows and responsive layout. Verify no output images clip significantly, copy remains readable and no machine sprite overlaps controls.

## Validation
TypeScript and Vite production build passed. Six deterministic game tests cover limits, exact targets, closest available target, duplicates, empty aim, and full collection. Visual interaction QA pending in the user's running browser (local preview access remains unavailable).

## Mobile play feedback
Essential aim slider, movement buttons, grab, result and reset are now visually grouped inside the machine stage on mobile. Cabinet height responds to the available viewport. Desktop retains side-by-side controls. The duplicate responsive renderings use distinct slider IDs, share the same state and only the visible set is keyboard-accessible. Score and collection stay below the machine.
