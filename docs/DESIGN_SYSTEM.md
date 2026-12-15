# Design system — The Playful Emporium
## Direction
Sophisticated toy boutique meets tactile editorial design. Large editorial typography, cream negative space, asymmetric layouts, colored stage transitions. Avoid repeated pink/rose treatment, generic gradients, identical rounded cards and cramped layout.
## Tokens
| Token | Value | Role |
|---|---|---|
| ink | #222B33 | primary text and dark surfaces |
| paper | #FFF9EA | warm editorial canvas |
| teal | #14675B | primary action, credibility |
| coral | #ED724E | selective expressive accent |
| sky | #B9DDF9 | hero scene |
| lilac | #DCD2FA | game stage |
| butter | #F9DA73 | gifting accents |
| mint | #D9EBC9 | playful sections |
| peach | #FBC8AC | collection tiles |
| cloud | #FFFFFF | cards and overlays |
Pink may exist within actual product art; never use prior repeated pink/rose as defaults.
## Type
Manrope variable as display/body fallback (locally bundled), expressive Fredoka where available, Caveat optional; headings 64-132 desktop, 42-70 mobile, weight 800, tight tracking. Body 16-18px, 1.6. Eyebrows 11-13px uppercase, spaced.
## Layout
12-column desktop, 4-column mobile. Max 1320px, 24-72px gutters, 96-144px section rhythm. Tiles 24-40px radius, rounded pills only for actions. Use generous whitespace, strong background differences.
## Motion
GSAP timeline/ScrollTrigger for hero entrance, pin/horizontal section, masks and scroll-driven reveals. Lenis on desktop with native touch; Motion for cards, dialog, springs. Canvas confetti on success, Embla for reviews. Never hide content if JS fails; reduced-motion disables smooth/pinned/ambient animations and autoplay.
## States
Accessible focus ring; visible labels; modal escape/close/focus restoration; game busy state and text result; video play/pause; error fallback. Lucide icons with text labels; no icon-only ambiguous actions.
## Asset policy
12 AI image concepts + 6 real photos + 2 films. Original artwork is illustrative, not verified inventory. Optimize WebP; do not remove provenance marks. Real photos separated.
