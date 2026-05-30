# Stitch Prompt — Qiandi's Personal Website Prototype

Use this prompt to generate a **high-fidelity UI prototype** (wireframe-level layout with full visual styling). **Do not include any photos, avatars, profile images, or placeholder portrait graphics.** Use typography, icons, geometric shapes, and text placeholders only.

---

## Role & Output Goal

You are an expert UI/UX designer and visual design specialist. Generate a **single-page scrollable personal portfolio website prototype** (or a multi-section layout that reads as one cohesive page) for an AI Product Manager named **QR**.

The prototype must feel like a **hacked terminal interface in a neon-drenched cyberpunk world** — professional, credible, and high-tech — not a generic template. Every section should express the Cyberpunk / Glitch design system below while presenting real content structure from the site map.

**Tech context (for layout thinking only — this is a design prototype, not code):**
- React + TypeScript + Vite
- Single-page with anchor navigation and smooth scroll
- Responsive: mobile-first, desktop-enhanced

---

## Site Identity

| Field | Value |
|-------|-------|
| Site name | Qiandi's Personal Website |
| Persona | QR — AI Product Manager |
| Positioning | AI Agents, RAG, business process intelligence, 0→1 product launch |
| Tone | Geek + professional; cool, rational, credible, high-tech |
| Core pillars | Personal information · Work showcase · Contact system |

---

## Design System — Cyberpunk / Glitch (Mandatory)

Apply this visual language consistently across all sections.

### Philosophy
"High-Tech, Low-Life." Gritty, electric, rebellious, futuristic-retro. The UI feels like a malfunctioning CRT monitor or rogue terminal — alive, volatile, data-corrupted. Imperfect technology is a feature: scanlines, chromatic aberration, signal noise.

### Color Tokens (Dark Mode Only)

```
background:          #0a0a0f   // deep void black, slight blue undertone
foreground:          #e0e0e0   // primary text
card:                #12121a   // card surface
muted:               #1c1c2e   // elevated chrome
mutedForeground:     #6b7280   // secondary text
accent (primary):    #00ff88   // electric green — Matrix-inspired
accentSecondary:     #ff00ff   // hot magenta
accentTertiary:      #00d4ff   // cyan
border:              #2a2a3a
destructive:         #ff3366
```

Map mind-map palette to tokens:
- Primary feel: deep black / deep blue → `background`, `card`, `muted`
- Accent CTAs: fluorescent green / cyan-green → `accent` (#00ff88)
- Body text: dark gray / dark green tone → `foreground`, `mutedForeground`
- Hero/section backgrounds: dark gradient mesh + subtle grid, not flat white

### Typography

- **Headings:** Orbitron, Share Tech Mono — geometric, uppercase, wide tracking
- **Body / UI:** JetBrains Mono, Fira Code — terminal monospace
- **Labels / badges:** Share Tech Mono, uppercase, letter-spaced

Scale:
- H1 hero: very large (6xl–8xl feel), black weight, uppercase, widest tracking
- H2 section: 4xl–5xl, bold, uppercase
- H3 cards: xl–2xl, semibold, uppercase
- Body: base, relaxed leading, wide tracking
- Meta / tags: sm monospace, uppercase

### Signature Visual Elements (Required)

1. **Scanline overlay** — subtle horizontal lines across entire viewport
2. **Chromatic aberration** — RGB split on hero headline (magenta left, cyan right)
3. **Neon glow** — stacked box-shadows on accent borders and CTAs, not flat color alone
4. **Chamfered corners** — clip-path 45° cuts on cards and buttons, not rounded rectangles
5. **Grid / circuit pattern** — faint 50px grid or PCB trace motif in at least one section
6. **Terminal aesthetic** — at least one block with `>` prompt prefix, monospace, blinking cursor `|`
7. **Glitch animation hint** — show hero title as if occasionally skewing (static frame OK for prototype)

### Components

**Buttons**
- Uppercase monospace, wide letter-spacing
- Default: transparent + 2px accent border + chamfer; hover fills accent with glow
- Primary CTA ("Contact Me"): solid accent background, dark text, glitch variant styling
- Ghost / outline variants for secondary actions

**Cards**
- Background `card`, 1px `border`, chamfered corners
- Hover: lift 1px, border → accent, neon glow
- **Terminal variant:** traffic-light dots header (red/yellow/green), dark bg, terminal chrome
- **Holographic variant:** glass blur, accent border at 30% opacity, corner accent brackets

**Project cards**
- Terminal or default card variant
- Title, one-line description, tag chips (e.g. AI Agent, RAG, 0→1)
- Hover state: float up, border glow, reveal 1–2 metric placeholders (e.g. "↑ 40% efficiency", "3 mo launch") — text only, no charts as images

**Inputs (Contact section)**
- Dark input bg, `>` prefix in accent, chamfer clip-path, neon focus ring

### Layout Rules

- Max content width ~1280px; full-bleed dark sections with inner container
- Generous vertical section padding (py-24+ feel)
- Hero: asymmetric 60/40 split minimum
- At least one section with slight skew or overlapping cards (negative margin)
- Feature/project grids: 1 col mobile → 2 col tablet → 3 col desktop
- Maintain accessibility: accent green on dark bg, visible focus rings with glow

**Do NOT use:** stock photos, avatar circles, illustration portraits, or image placeholders for people. Use initials, geometric logo, or icon-only marks instead.

---

## Information Architecture & Page Sections

Build as **one scrollable page** with these anchored sections. Navigation jumps smoothly to each.

### Global — Header / Navigation

- **Position:** fixed top, aligned **top-right** (logo + nav cluster)
- **Logo:** single character **"Q"** — large, accent neon glow, no image
- **Nav items (horizontal):**
  1. Home
  2. About Me
  3. Portfolio
  4. Methodology
  5. Contact Me
- Active section indicator: accent underline or glow
- Mobile: collapse to hamburger or abbreviated labels; keep "Q" logo visible
- Optional: thin scanline + bottom border on header bar

---

### Section 1 — Home (Hero) `#home`

**Primary headline (H1):**
> Hi, I'm QR, an AI Product Manager.

Style: glitch + chromatic aberration + neon green glow on key words ("QR", "AI")

**Subheadline:**
> Focusing on AI Agents, RAG, business process intelligence, and 0→1 product launches.

Style: monospace, optional trailing blink cursor; typewriter aesthetic

**CTA button:**
- Label: **Contact Me**
- Style: glitch/primary button variant, high-brightness green
- Behavior note (annotate in prototype): scrolls to Contact section; secondary path to Portfolio

**Hero layout:**
- Left (60%): headline, subhead, CTA stack
- Right (40%): holographic HUD panel — fake terminal readout with lines like:
  - `> status: online`
  - `> role: product_manager`
  - `> stack: agents | rag | 0-1`
  - No avatar — geometric Q watermark or circuit diagram only

**Background:** dark gradient mesh + faint grid; scanlines over full hero

---

### Section 2 — About Me `#about`

**Section title:** About Me

**Subsections (stack or 2-column on desktop):**

1. **Personal Bio**
   - Placeholder paragraph (3–4 lines lorem styled as real copy tone: product-minded, AI-focused)
   - Terminal card variant optional

2. **Product Capabilities**
   - Tag grid or icon+label rows (icons only, no photos):
     - AI Agent design
     - RAG systems
     - Business process intelligence
     - 0→1 product launch
     - PRD / roadmap / metrics

3. **AI Project Experience**
   - Bulleted or mini-card list of named projects (text only):
     - Supermarket Manager Agent
     - Store Digital Operation Management APP
     - Data Inventory Skill
     - Activity Review Skill
     - Intelligent Scheduling Skill

4. **Design & Interaction Background**
   - Short text block: UX for AI products, conversation design, workflow tooling
   - Optional: skill bars as monospace progress lines (`████████░░ 80%`) not image charts

**Interaction note:** modules fade/slide in on scroll (show mid-animation frame if possible)

---

### Section 3 — Portfolio `#portfolio`

**Section title:** Portfolio / Work Showcase

**Layout:** responsive grid of **6 project cards** (can reuse the 5 named projects + 1 featured duplicate or "Case Study" slot)

Each card contains:
- Project name (uppercase H3)
- One-line outcome statement
- 2–3 tech/domain tags (monospace chips with accent border)
- `View Details →` text link or button (outline variant)
- Hover state artboard: lifted card, neon border, 2 stat callouts as text

**No project thumbnails or screenshots** — use chamfered dark panels with title typography and accent corner brackets only.

**Interaction note:** cards clickable → detail could be modal or expanded panel (show one expanded state with bullet deliverables, role, timeline — all text)

---

### Section 4 — Methodology `#methodology`

**Section title:** Methodology

Content blocks (3 columns desktop, stack mobile):

1. **Discover** — user research, problem framing, AI feasibility
2. **Define** — PRD, agent architecture, RAG pipeline design
3. **Deliver** — 0→1 launch, iteration, business metrics

Each block: holographic or default card, icon in bordered square (Lucide-style line icons), uppercase title, 2-line description.

Optional terminal strip at bottom:
```
> workflow: discover → define → deliver → measure
```

---

### Section 5 — Contact Me `#contact`

**Section title:** Contact Me

**No avatar.** Instead use:
- Large geometric **"Q"** mark or abstract hex icon with neon glow
- Or initials `QR` in Orbitron inside chamfered frame

**Contact methods (3 rows or cards):**

| Channel | Display |
|---------|---------|
| WeChat | Label + placeholder ID text field style |
| GitHub | `@username` monospace link styling |
| Google Email | `name@gmail.com` monospace link styling |

Optional: minimal contact form (Name, Message) with terminal inputs — decorative for prototype; submit button outline variant.

---

### Global — Footer

- Copyright line
- Repeat nav links or social text links only
- Muted foreground on dark bg
- Thin accent top border with glow

---

## Interaction & Motion (Annotate on Prototype)

| Behavior | Spec |
|----------|------|
| Page / section enter | Fade-in + slight upward translate (150–300ms, sharp/digital easing) |
| Scroll reveal | Staggered fade-in per module as user scrolls |
| Nav click | Smooth scroll to anchor; active nav item glow |
| Home CTA | Scroll to `#contact`; optional secondary link to `#portfolio` |
| Project card hover | translateY(-4px), accent border, neon shadow, show metric text |
| Project card click | Expand detail panel or navigate to detail frame (text-only) |
| Loading state (optional frame) | Full-screen terminal boot sequence: scanning lines, `[ OK ]` tokens, no spinner photos |

Respect reduced-motion: note static alternative without glitch animation.

---

## Responsive Breakpoints

- **Mobile (<768px):** single column, hamburger nav, hero HUD hidden or collapsed, stacked cards, H1 scaled down but still uppercase + glitch
- **Tablet (768–1024px):** 2-column grids, condensed nav
- **Desktop (1024px+):** full nav top-right, 3-column portfolio, hero 60/40 split, HUD panel visible

Touch targets ≥44px height on all buttons and nav items.

---

## Deliverables Requested from Stitch

1. **Desktop prototype** — full single-page scroll, all 5 sections + header + footer
2. **Mobile prototype** — same content, adapted layout
3. **Component states artboard** (optional): button variants, card hover, nav active, terminal card, expanded project detail
4. **Loading / boot screen** (optional single frame) — old terminal aesthetic

**Explicit exclusions:**
- No profile photos, avatars, headshots, or human imagery
- No stock photography or decorative illustrations of people
- No external screenshot mockups inside project cards — typography and UI chrome only

---

## Copy Deck (Use Verbatim Where Noted)

**Hero H1:** Hi, I'm QR, an AI Product Manager.

**Hero subtitle:** Focusing on AI Agents, RAG, business process intelligence, and 0→1 product launches.

**Primary CTA:** Contact Me

**Nav:** Home · About Me · Portfolio · Methodology · Contact Me

**Featured projects (names only):**
- Supermarket Manager Agent
- Store Digital Operation Management APP
- Data Inventory Skill
- Activity Review Skill
- Intelligent Scheduling Skill

**Footer:** © 2026 Qiandi's Personal Website. All rights reserved.

---

## Quality Bar

The result must **not** look like a generic Bootstrap portfolio. It must immediately read as:
- Cyberpunk terminal × professional PM portfolio
- Neon green accent on void black
- Chamfered panels, scanlines, glitch hero, monospace body
- Clear IA matching the mind map: personal info, work showcase, contact system
- Credible for an AI Product Manager audience — rational layout, ample whitespace within dark theme, data/product language in copy placeholders

Generate the prototype now.
