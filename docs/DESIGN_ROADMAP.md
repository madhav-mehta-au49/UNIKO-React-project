# UNIKO — Section-by-section design roadmap

## Current baseline
React/Vite/TypeScript/Tailwind, GSAP ScrollTrigger, Lenis, Motion, Embla, Lucide; 12 promotional images, 6 showroom photos, 2 videos. First build and logic tests passed. Final visual QA pending. Non-commerce showcase, not a shopping site.

## Design direction
Original premium toy boutique editorial style: ivory, teal, sky, butter yellow, mint, lavender and coral accents. Preserve distinct color rhythms. No repetitive pink palette, generic SaaS motifs or copied website identity. Use supplied mascot and authentic store photos; label illustrative product art. Official logo/hours pending.

## Phase 1 — Signature opening
1. Custom gift-box preloader: two-layer lid/base, 1-second timeline, session-only.
2. Floating navigation: compact, animated active indicator, mobile overlay.
3. Hero: giant expressive heading, floating original mascot and independently animated toys, camera-like parallax, scroll exit; accessible CTA and rating.
4. Brand intro: animated text reveal, marquee and transitions.
References: 21st.dev Navbar Menu, Animated Navigation Tabs, Floating Icons Hero Section, Scroll Morph Hero, Interactive Hover Button, Text Scroll Animation.
Acceptance: hero first impression, desktop/mobile no clipping, working navigation, reduced motion, no blocking loader.

## Phase 2 — Collection storytelling
5. Six asymmetric editorial bento tiles. Each category uses existing artwork, opens detail gallery.
6. Featured friends: horizontally scrolling product-style rails on desktop; native swipe on mobile; no pricing or stock claims.
References: Interactive Bento Gallery, Scroll Cards, Card Fan Carousel, Spatial Product Showcase.
Acceptance: all categories navigable, image and copy readable, no page overflow, keyboard-friendly dialog.

## Phase 3 — Signature interactive experience
7. Custom virtual claw game: supplied empty cabinet + isolated toy sprites, move/grab controls, spring release and celebratory motion, repeatable result; no real prizes.
8. Occasion gifting: image/video expansion with scroll timeline, birthdays, anniversaries, friendship and just-because.
References: Scroll media expansion hero, Container Scroll Animation, Zoom Parallax.
Acceptance: visible claw position, hit/miss/replay, mobile touch and keyboard, no autoplay audio; optional video.

## Phase 4 — Showroom and trust
9. Shop photography: six real photos, animated masonry/photo stack, mask reveal and accessible lightbox.
10. Reviews: 4.9/116 supplied rating, authentic excerpts, carousel.
11. Location: address, call, maps directions, qualified closing time.
12. Footer: animated original mascot and brand typography with clear links.
References: Shared Element Gallery, Gallery Grid with Lightbox, Animated Testimonials, Motion Footer.
Acceptance: real images remain authentic; links work, modal closes, review controls work.

## Phase 5 — Polish and validation
Test 1440/768/390 widths, keyboard/reduced motion, scroll/pinning release, contrast, gallery, game, video, direction/call links; lazy-load media and prevent excessive GPU use; npm run typecheck, npm test, npm run build. Review with client before deployment.

## Reference workflow
Use component inspiration from https://21st.dev/community/components, https://21st.dev/community/components/explore/scroll-animation-component, https://21st.dev/community/components/explore/react-gallery. For each chosen reference supply URL/name plus prompt or code and license. Adapt only relevant behavior; inspect dependencies and license. Prioritize existing libraries and avoid unnecessary imports. One phase per commit, pull and check on desktop and mobile, approve then proceed. Start by selecting navbar, hero animation (floating parallax OR scroll morph), and button interaction reference. Build custom mascot art rather than copying existing branded UI.
