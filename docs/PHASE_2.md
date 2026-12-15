# Phase 2 — Collections & featured friends
Status: implemented; TypeScript, Vite build and all three existing unit tests passed. Browser visual approval pending; approved Phase 1 retained without design changes.

## Design
A cream editorial section contains six varied-width bento collection tiles. Each uses existing original graphical media, its own palette, category number, descriptor, icon and magnetic-feeling spring image movement. Tiles open the existing accessible detail dialog. No price/availability claims.
The five-character promenade includes Teddy and four plush friends against colorful arched backdrops. Desktop uses GSAP scroll-controlled pin and horizontal translation, with progress indicator. Touch/small-height/reduced-motion uses native horizontal scrolling and button controls. Illustrative artwork is labeled rather than presented as inventory.

## Acceptance
All six categories and imagery visible; click opens matching title/details and close works; pointer parallax and hover arrow present on desktop; cards fit mobile. Featured rail scrolls vertically-to-horizontally on large desktop, then releases; five friends accessible by mobile swipe/buttons; responsive layout and no body clipping. Existing video section and Phase 3+ untouched.

## Visual feedback revision
Welcome to Our World now has a dedicated editorial film stage, real video frame poster, muted in-view playback, manual play/pause and playback progress. The character cards have a dedicated portrait region using fitted SVG quadrant views of original toy artwork and a separate caption panel; the desktop scroll rail and mobile swipe controls are retained.

## Second visual feedback revision
Removed the standalone generated hero-film presentation from the visible page. Replaced it with an authentic showroom teaser with real store photos, store differentiators, visit links and supplied rating. The original video remains available in assets. User screenshot revealed the character profile cards inherited flex-end justification after switching to grid, compressing the implicit column. Set an explicit minmax(0,1fr) grid column and stretch portrait/footer across its full width.
