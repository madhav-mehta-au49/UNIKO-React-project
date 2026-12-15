# Phase 4 — Real showroom, reviews, location and footer
## Implementation
- Six authentic photo masonry-style mosaic cards with GSAP mask reveals, hover zoom and accessible native dialog. Previous/next, ArrowLeft/ArrowRight, Escape, caption and count; real photos kept intact and full view via lightbox.
- Three supplied review excerpts in Embla carousel with explicit 4.9/5 and 116-review source qualification. No live-data claims.
- Clear showroom address, click-to-call, Google Maps directions, listed closing time qualified. Optional map iframe created only when the visitor chooses Preview location; external Maps link still available.
- Original editorial dark teal branded footer, source mascot, navigation, contact and back-to-top.
- Approved Phases 1–3 retained.
## Acceptance
Inspect six photos vs. actual assets, modal keyboard navigation and close, review controls, rating qualification, address, phone, directions, optional map, mobile stacking and footer links. Ensure no commerce or invented details.

## Review design feedback
Replaced the original carousel with the user-supplied testimonials-6 interaction: three vertical looping columns on desktop, two on tablet, one on mobile, staggered speed/direction, gradient masks, hover pause and a Pause & read all control. Reusable UI primitives are in src/components/ui (testimonials-6, infinite-slider, avatar), consistent with shadcn-style source organization. Existing Vite/TypeScript/Tailwind configuration retained; no CLI initialization or new dependencies. Only three supplied UNIKO excerpts are used; repeated visuals are labeled, clone text hidden from assistive technology, initials instead of fictitious profile pictures.
## Visit and footer feedback
Redesigned the visit section around a sky-blue location feature with real showroom photograph, on-demand map and separate branded information card. Removed Gujarati wordmark on website. Footer now has a butter-yellow playful farewell scene with original teddy and floating toy sprites, oversized teal branding/navigation. Added independent floating WhatsApp enquiry link and visit/footer WhatsApp actions using supplied store number; WhatsApp registration is not independently verified. Links open a prefilled enquiry draft; no message is sent automatically.
