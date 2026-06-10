---
name: "Jo / NomadaToast"
description: "Motion-first AI website recreation portfolio"
colors:
  signal-blue: "#30b8ff"
  deep-black: "#080808"
  warm-paper: "#F0EDE8"
  paper-dim: "#efebe4"
  charcoal-mute: "#585551"
  deep-teal: "#006aaa"
  ember-border: "#191513"
typography:
  display:
    fontFamily: "mango-grotesque, sans-serif"
    fontSize: "8.75rem"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "normal"
  headline:
    fontFamily: "Syne, sans-serif"
    fontSize: "clamp(2rem, 8vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.02em"
  title:
    fontFamily: "Syne, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Syne, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 2.1
    letterSpacing: "normal"
  label:
    fontFamily: "Space Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.22em"
rounded:
  none: "0"
  pill: "999px"
spacing:
  xs: "0.625rem"
  sm: "1.25rem"
  md: "2.5rem"
  lg: "3.75rem"
  xl: "7.5rem"
  xxl: "10rem"
components:
  button-copy:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#000000"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
  button-copy-hover:
    backgroundColor: "oklch(82% 0.18 240deg)"
    textColor: "#000000"
  nav-link:
    textColor: "{colors.warm-paper}"
    padding: "0"
  nav-link-hover:
    textColor: "{colors.warm-paper}"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.pill}"
    padding: "0"
---

# Design System: Jo / NomadaToast

## 1. Overview

**Creative North Star: "The Motion Lab"**

A workshop where experimental energy meets technical rigor. Every demo, recreation, and motion proof is a lab experiment — methodical in execution, bold in presentation. The dark canvas is not atmosphere for its own sake; it's the controlled environment where work is tested under spotlights.

The system rejects flashy-without-substance spectacle. Every animation serves communication: a scroll indicator that teaches, a hover state that reveals, a transition that carries the eye. It also rejects generic agency templates — cream backgrounds, identical card grids, stock imagery. This portfolio proves precision through its own execution; sloppy portfolio = no credibility.

The aesthetic sits between terminal-native technical UI and theatrical showmanship. Monospace metadata labels carry engineering credibility. Display-weight Mango Grotesque titles demand attention. The blue accent — a single, committed signal color — threads through both as the studio's voice.

**Key Characteristics:**
- Near-black void as canvas, not decoration
- Three-font system pairing contrast axes: display condensed (Mango Grotesque) + variable weight workhorse (Syne) + monospace technical (Space Mono)
- Single accent color used with restraint — signal, not saturation
- Opacity as the primary interaction language (0.2 → 1.0 on hover)
- Clip-path and transform-driven motion over layout animation
- Hidden scrollbars, Lenis smooth scroll, WebGL background layer

## 2. Colors

A restrained palette on a near-black field. The blue accent is the only saturated color; everything else is a tonal neutral.

### Primary
- **Signal Blue** (`#30b8ff` / `oklch(75% 0.15 230)`): The studio's single voice. Used on accent text (tags, dates, active states, badges), the scroll indicator bar, selection highlight, hover underlines, and the "Copy email" CTA. Never on large surfaces.

### Secondary
- **Deep Teal** (`#006aaa` / `oklch(48% 0.14 240)`): A darker blue for secondary emphasis — award badge borders that need to stand apart from neutral borders without competing with Signal Blue.

### Neutral
- **Deep Black** (`#080808` / `oklch(5% 0 0)`): Body background. True black at near-zero lightness.
- **Warm Paper** (`#F0EDE8` / `oklch(95% 0.01 80)`): Primary text. A warm off-white with minimal chroma — readable without being sterile.
- **Paper Dim** (`#efebe4`): Secondary text, hero name lines. Slightly warmer than Warm Paper.
- **Charcoal Mute** (`#585551` / `oklch(42% 0.01 80)`): Tertiary text — year labels, award org counts, footer dim copy. Low enough to recede, high enough to remain legible on dark surfaces (contrast ~5.5:1 against Deep Black).
- **Ember Border** (`#191513` / `oklch(12% 0.01 60)`): Structural dividers, scroll bar track, section borders. Nearly invisible against the background — presence through subtlety.

### Named Rules
**The One Signal Rule.** Signal Blue is the only saturated color in the system. Its rarity is the point. If a second accent appears, the system has drifted.

## 3. Typography

**Display Font:** Mango Grotesque (Bold 700) — condensed, high-impact, uppercase project titles
**Body Font:** Syne (Variable 400–800) — geometric variable-weight workhorse for headings, body, and UI
**Label Font:** Space Mono (400, 400i, 700) — monospace for metadata, timestamps, navigation, technical labels

**Character:** Three fonts on three contrast axes. Mango Grotesque is the theatrical poster — massive, condensed, shouting project names. Syne is the confident architect — clean geometric forms at any weight from light body to extra-bold headlines. Space Mono is the engineer's logbook — timestamps, coordinates, technical metadata. The pairing works because each font owns a non-overlapping territory.

### Hierarchy
- **Display** (Mango Grotesque 700, 8.75rem, line-height 0.85): Project titles in the projects list. Uppercase, white-space: pre. The largest type in the system — pure impact.
- **Headline** (Syne 800, clamp(2rem, 8vw, 6rem), line-height 0.9): Hero names ("JO / TOAST"), about section display text. Flexible scale via viewport units.
- **Title** (Syne 800, 2.5rem, line-height 1.1, letter-spacing -0.02em): Section titles — current project names, award project names. Desktop 2.5rem, mobile 1.5rem.
- **Body** (Syne 400, 0.875rem, line-height 2.1): Description paragraphs. Generous line-height for readability on dark backgrounds.
- **Label** (Space Mono 400, 0.6875rem, letter-spacing 0.22em, uppercase): Section markers, dates, badge text, navigation links, clock display, copyright. The system's metadata voice.

### Named Rules
**The Territory Rule.** Each font owns its lane. Mango Grotesque never appears at body size. Syne never goes monospace. Space Mono never goes display-large. Mixing lanes destroys the contrast that makes the pairing work.

## 4. Elevation

Flat-by-default with glow-on-state. No box-shadows anywhere in the system. Depth is conveyed entirely through:

- **Opacity layering**: fixed overlays (header z-1000, footer z-600, WebGL z-0) at different opacity levels
- **Z-index stacking**: semantic layers from background (0) through content (1) to fixed UI (600–1000) to overlays (9997–10000)
- **Blue accent glow**: Signal Blue carries the only "bright" energy in the system, functioning as a luminous depth cue against the dark void

### Named Rules
**The No Shadow Rule.** This system has zero box-shadows. Depth comes from layering, opacity, and the single blue signal. If you reach for `box-shadow`, you've left the lab.

## 5. Components

### Navigation
A fixed header (`z-index: 1000`) spanning the viewport width. Left nav (Projects, About) and right nav (Playground, Contact) flanking a centered diamond logo. Links in Space Mono at `max(12px, 0.75rem)`, opacity 0.5, transitioning to 1.0 on hover. The nav hides entirely on mobile, replaced by a text "MENU" button with dropdown.

### Theme Toggle
A pill-shaped switch (28×14px, border-radius 999px) at bottom-left with a 6×6px thumb that translates 14px on activation. Paired with an uppercase "LIGHTS" label in Syne. The toggle flips the `data-theme` attribute on `<html>`.

### Project Menu Items
Full-width list items with massive Mango Grotesque titles at 8.75rem. Default opacity 0.2; hover brings to 1.0 with a 0.3rem blue left bar appearing via opacity transition. Number in Space Mono, blue on hover. Thumbnail column (9.375rem wide) absolutely positioned right — grayscale by default, transitioning to color + scale(1.2) on the hovered item.

### Scroll Indicator
Centered at bottom of hero. "SCROLL" label in Space Mono at 0.625rem, opacity 0.5. Below it, a 1px-wide × 2.75rem-tall track in Ember Border with a Signal Blue bar animating top: -100% → 100% infinitely. Fades to opacity 0 once scroll begins.

### Award Items
Grid layout: 3.75rem number column + flexible content + auto org count. Border-bottom in Ember Border. Badges as inline pill-shaped tags — mono label, 1px border, uppercase. Highlighted badges get Deep Teal border + Signal Blue text.

### Copy Email Button
Solid Signal Blue background, black text, 10rem × 3.75rem. Space Mono 0.8125rem, letter-spacing 0.15em, uppercase, weight 700. Hover lightens to `oklch(82% 0.18 240)`. Paired with a border-only mailto button that shares the height, with an arrow-sweep clip-path animation on hover.

## 6. Do's and Don'ts

### Do:
- **Do** use opacity transitions (0.2 → 1.0) as the primary hover language. Opacity is this system's "click here."
- **Do** use Space Mono for all metadata, timestamps, and structural labels. It carries the engineering credibility.
- **Do** use clip-path animations (arrowSweep, inset reveals) over opacity fades for directional motion.
- **Do** maintain the z-index hierarchy: WebGL (0) → content (1) → footer (600) → header (1000) → overlays (9997+).
- **Do** use Ember Border (`#191513`) for structural dividers — barely visible, still structurally present.
- **Do** test text contrast against Deep Black. Charcoal Mute (#585551) at body size needs verification.

### Don't:
- **Don't** add a second saturated color. Signal Blue is the only accent. The One Signal Rule is absolute.
- **Don't** use box-shadows. Depth comes from opacity layering and z-index stacking. The No Shadow Rule.
- **Don't** use Mango Grotesque at sizes below 3rem. It's a display-only face.
- **Don't** make motion gratuitous. Every animation must serve communication — "substance over spectacle" (PRODUCT.md). If removing the animation loses no information, remove it.
- **Don't** use cream/sand/beige backgrounds. The dark void is the brand. Lightening the background destroys the lab metaphor.
- **Don't** use identical card grids. The projects list uses a deliberately asymmetric layout (massive titles left, small thumbs right) that breaks the template feel.
- **Don't** default to bounce or elastic easing. Use cubic-bezier(0.16, 1, 0.3, 1) — the system's expo ease-out.
