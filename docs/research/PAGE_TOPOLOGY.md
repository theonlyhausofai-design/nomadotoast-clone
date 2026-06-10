# Page Topology — jo-nomadatoast-yuta-demo.vercel.app

## Overview
Single-page dark portfolio site. data-page="top" is the landing page.
Uses Lenis smooth scroll, WebGL canvas background, Astro view transitions.

## Layout Structure
- `#webgl` — Fixed fullscreen WebGL canvas (z-index: 0)
- `.l-header` — Fixed top header (z-index: 1000)
- `.c-tempo` — Fixed left clock display (z-index: auto, opacity 0.6)
- `.c-heading` — Fixed right heading display (z-index: auto, opacity 0.6)
- `.l-main` — Scrollable main content (hidden scrollbar via Lenis)
  - `.l-wrapper` — Content wrapper with top padding
    - `#nyan-loader` — Fixed loading counter (z-index: 9999)
    - `#intro-counter` — Fixed intro counter (z-index: 9998)
    - `#reaction-hud` — Fixed reaction time game HUD (z-index: 9997)
    - `#pg-close-btn` — Fixed close button for playground
    - `.titleWrap` — Hero section (100dvh)
      - `.hero__content` — Title content at bottom
      - `.scroller` — Scroll indicator at 87dvh
    - `.contentSection--first` — Empty spacer section
- `.l-footer` — Fixed bottom footer (z-index: 600)
  - `.switcher` — Dark/light toggle (bottom-left)
  - `.sns` — Social links (bottom-right)

## Sections (top to bottom)
1. **WebGL Background** — Full-screen fixed canvas
2. **Header** — Logo (diamond SVG), left nav (Projects, About), right nav (Playground, Contact)
3. **Tempo Clock** — Fixed left, shows current time + "TOKYO"
4. **Heading** — Fixed right, shows "TOAST LAB"
5. **Nyan Loader** — Flickering "000" counter overlay
6. **Intro Counter** — Right-side counter during loading
7. **Reaction HUD** — "PRESS SHIFT" reaction time game
8. **Hero Title** — "Jo / NomadaToast — AI Website Recreation"
9. **Scroll Indicator** — Animated bar with "SCROLL" label
10. **Footer** — Light/dark switcher + social links (X, Instagram)

## Interaction Model
- Header hidden on top page (visibility: hidden, opacity: 0)
- Lenis smooth scrolling
- Dark/light theme switcher
- Reaction time game (Shift key)
- Loading animation sequence
- Scroll-driven reveals on content pages
- View transitions between routes (Astro-style)

## CSS Variables
```
--col-white: #F0EDE8
--col-black: #080808
--col-blue: #30b8ff
--font-syne: "Syne", sans-serif
--font-space-mono: "Space Mono", monospace
--font-mango-grotesque: "mango-grotesque", sans-serif
--about-fg: #efebe4
--about-fg-dim: #585551
--about-accent2: #006aaa
--about-border: #191513
```

## Fonts
- **Mango Grotesque** (Bold 700) — Display/title font, self-hosted woff2
- **Syne** (Variable 400-800) — Heading/UI font, self-hosted woff2
- **Space Mono** (400, 400i, 700) — Monospace/label font, self-hosted woff2
- **Hiragino Kaku Gothic ProN, Hiragino Sans, Meiryo** — System Japanese fallback

## Breakpoints
- Desktop: > 980px
- Mobile: <= 980px
- Large desktop: > 1440px (font-size: 17.5px)
- Mid desktop: 980-1440px (font-size: max(14px, 1.2vw))
