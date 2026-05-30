---
name: Neon Protocol
colors:
  surface: '#131318'
  surface-dim: '#131318'
  surface-bright: '#39383e'
  surface-container-lowest: '#0e0e13'
  surface-container-low: '#1b1b20'
  surface-container: '#1f1f25'
  surface-container-high: '#2a292f'
  surface-container-highest: '#35343a'
  on-surface: '#e4e1e9'
  on-surface-variant: '#b9cbb9'
  inverse-surface: '#e4e1e9'
  inverse-on-surface: '#303036'
  outline: '#849585'
  outline-variant: '#3b4b3d'
  surface-tint: '#00e479'
  primary: '#f1ffef'
  on-primary: '#003919'
  primary-container: '#00ff88'
  on-primary-container: '#007139'
  inverse-primary: '#006d37'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#f6fcff'
  on-tertiary: '#003642'
  tertiary-container: '#a7e8ff'
  on-tertiary-container: '#006b82'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#60ff99'
  primary-fixed-dim: '#00e479'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005228'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#b4ebff'
  tertiary-fixed-dim: '#3cd7ff'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5f'
  background: '#131318'
  on-background: '#e4e1e9'
  surface-variant: '#35343a'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: 0.1em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: 0.05em
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.2em
  code-snippet:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

This design system embodies the "High-Tech, Low-Life" philosophy, bridging the gap between professional AI product management and the raw, electric energy of a cyberpunk underground. It is designed to feel like a high-clearance terminal interface—credible enough for executive review, yet rebellious enough to signal a disruptive, future-forward mindset.

The aesthetic is a hybrid of **Brutalism** and **Retrofuturism**. It utilizes the structural rigidity of command-line interfaces (CLI) while layering on the atmospheric depth of 80s sci-fi. Key visual signatures include:

- **Scanlines & Interference:** Subtle horizontal overlays and periodic "glitch" animations on hover states to simulate a CRT monitor.
- **Chromatic Aberration:** Micro-offsets of red and blue channels on large display headings to create visual tension.
- **Chamfered Geometry:** A departure from standard border-radii, using 45-degree corner cuts to suggest military-grade hardware.
- **The Glow:** Strategic use of neon luminescence to highlight critical paths, simulating the light bleed of a high-contrast phosphorus display.

## Colors

The palette is strictly dark-mode, anchored in a "Deep Void" black that allows the accent colors to punch through with maximum luminosity.

- **Electric Green (Primary):** Used for terminal prompts, successful actions, and primary CTAs. It represents "system ready" status.
- **Hot Magenta (Secondary):** Reserved for experimental features, creative sections, and high-energy interactions.
- **Cyber Cyan (Tertiary):** Used for data visualization, technical specs, and informational links.
- **Destructive Red:** A sharp, high-visibility pinkish-red for errors and critical system warnings.
- **Surface Tiers:** Backgrounds use `#0a0a0f`. Elevated containers use `#12121a`, while interactive "chrome" (like headers or sidebars) uses `#1c1c2e`.

## Typography

Typography is the backbone of the terminal experience. We use a mix of geometric technicality and monospaced precision.

- **Headlines:** Utilizes wide tracking and uppercase transformations. For the most distinctive "glitch" effect, apply a text-shadow with a 1px offset in magenta and cyan to mimic chromatic aberration.
- **Body:** JetBrains Mono provides superior legibility for long-form case studies while maintaining the "terminal" feel. 
- **Labels:** Small, wide-tracked, and bold. These should feel like metadata tags on a HUD.
- **Styling Note:** All links should be underlined with the primary accent color. The cursor should be treated as a block element `█` when indicating an active text input area.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy, mirroring the structured output of a console.

- **The Grid:** A 12-column system on desktop with a max-width of 1200px. Content is often contained within "modules"—bordered boxes that reinforce the feeling of separate system components.
- **Margins & Gutters:** Generous 24px gutters ensure that even with heavy borders and neon glows, the interface doesn't feel cluttered.
- **Breakpoints:**
  - **Desktop (1024px+):** Full 12-column grid. Sidebars used for navigation.
  - **Tablet (768px - 1023px):** 8-column grid. Margins reduced to 32px.
  - **Mobile (< 767px):** 4-column fluid grid. Headings scale down significantly to prevent overflow. Navigation collapses into a full-screen terminal overlay.

## Elevation & Depth

Standard shadows are replaced with **Neon Glows** and **Tonal Layering**.

- **Level 0 (Floor):** The base `#0a0a0f` background. Often features a subtle 10% opacity grid pattern.
- **Level 1 (Card):** Surfaces use `#12121a` with a 1px solid border of `#2a2a3a`.
- **Level 2 (Interactive):** When hovered, elements do not "lift" via Z-axis shadows. Instead, their border-color switches to an accent color (Green/Magenta) and gains a `0px 0px 15px` outer glow in that same color.
- **Atmospherics:** A persistent, low-opacity fixed overlay of horizontal scanlines (1px lines every 4px) should be applied to the entire viewport to unify the "screen" experience.

## Shapes

The design system strictly avoids standard border-radii. 

- **Chamfered Corners:** All primary containers and buttons use a `clip-path` to create a 45-degree "cut" corner (approx 8px-12px size). This gives the UI a faceted, machined look.
- **Borders:** Consistent 1px weight. Using 2px borders only for "active" or "primary" system states.
- **Dividers:** Use dashed or dotted lines to represent data-flow breaks, mimicking old-school dot-matrix printouts.

## Components

- **Buttons:** 
  - *Primary:* Chamfered corners, background `#00ff88`, text `#0a0a0f`. On hover, add a heavy green glow.
  - *Secondary:* Ghost style with `#2a2a3a` border and white text. On hover, border turns `#ff00ff` with a magenta glow.
- **Cards:** 
  - Background `#12121a`. Must feature a "header" area with a small label (e.g., `[SECTION_01]`) in the top-right corner.
- **Inputs:** 
  - Prefixed with a static `>` character. No background, just a bottom border. Focus state triggers a full-box border with the primary accent color and a blinking block cursor.
- **Chips/Status:** 
  - Rectangular (0px radius). Use for "tags" (e.g., `[AI_MODEL]`, `[STRATEGY]`).
- **Lists:** 
  - Each list item should be prefixed with a hexadecimal index (e.g., `0x01`, `0x02`) rather than standard bullets or numbers.
- **Glitch Overlay:** 
  - A utility class that applies a brief CSS animation involving `transform: translate()` and `skew()` to be used sparingly on display headings.