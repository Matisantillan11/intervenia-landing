---
version: alpha
name: Intervenia — landing
description: Sober clinical editorial. A near-white page with a cool, faintly indigo neutral ladder; the product's indigo (#353084) is the only saturated color. Geist carries everything; an Instrument Serif italic accent marks one phrase per display heading. Cards are white with a hairline and a soft indigo-tinted shadow. One dark indigo band closes the page. A single heartbeat line is the brand's illustration.

colors:
  background: "#fcfcfd"
  surface: "#ffffff"
  subtle: "#f8f8fb"
  foreground: "#17162b"
  muted-foreground: "#5a5972"
  border: "#e4e4ec"
  input: "#cfcfdc"
  primary: "#353084"
  primary-hover: "#2d2779"
  primary-foreground: "#ffffff"
  accent: "#f3f3fa"
  accent-foreground: "#353084"
  ring: "#353084"
  inverse: "#0f0c33"
  inverse-foreground: "#f8f8fb"
  inverse-muted: "#cbc9e6"
  success: "#027a48"
  destructive: "#b42318"

typography:
  display:
    fontFamily: "Geist Variable"
    fontSize: "clamp(40px, 5.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  accent:
    fontFamily: "Instrument Serif"
    fontStyle: italic
    fontWeight: 400
  h2:
    fontFamily: "Geist Variable"
    fontSize: "clamp(30px, 4.5vw, 48px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  h3:
    fontFamily: "Geist Variable"
    fontSize: 18px
    fontWeight: 600
  body:
    fontFamily: "Geist Variable"
    fontSize: 16px
    lineHeight: 1.6
  lead:
    fontFamily: "Geist Variable"
    fontSize: 18px
    lineHeight: 1.65

rounded:
  control: 8px
  field: 6px
  card: 16px
  band: 24px
  full: 9999px

spacing:
  unit: 4px
  section-y: "80px → 112px (md)"
  container: "1152px max, 16/24/32px gutters"
---

## Overview

**North star: "The clinical record, beautifully kept."** The landing should feel like the product's best page: exact, calm, trustworthy — the opposite of a loud startup site. Elegance comes from restraint (one color, generous whitespace, precise type) and from one editorial gesture: a serif italic phrase in display headings.

It shares the product's DNA (indigo `#353084`, Geist, hairlines, the pulse mark) with the signed-in app (see `../intervenia/apps/web/DESIGN.md`), but is allowed more air, larger type, soft shadows and motion.

**Key characteristics**

- Light only (`color-scheme: light`). Near-white floor `#fcfcfd`, white cards, `#f8f8fb` bands with hairlines top and bottom to alternate rhythm.
- **Indigo is the only accent**: primary buttons, the serif accent, inline icons, focus rings, progress fills. No second hue except success/destructive text in the form.
- **Geist for everything**, tight tracking on headings. **Instrument Serif italic** for exactly one phrase per display heading (`ACCENT` in `_constants/styles.ts`) and the manual quote in the origin band. Never for body text, buttons or labels.
- Cards: white, 1px `border`, 16px radius, `shadow-card`; hover lifts 4px to `shadow-float`. Controls (buttons, inputs) 8px/6px radius — closer to the app.
- The **pulse line** (`_components/pulse-line`) is the only illustration: the app login's heartbeat (a 12% trace plus a looping stroke), in primary under the hero and indigo-300 in the closing band. No stock photos, no 3D, no gradients-as-decoration beyond the faint radial wash behind the hero.
- The product itself is the hero image: `FormPreview` recreates the real form (fields, nomenclator match, autosave) with fictional, generic data. `AuditPreview` (in Features, "Coordinar al equipo") shows a sent intervention's history in the app's own wording, with roles instead of names.

## Colors

All values live in `src/app/globals.css` `@theme`: primitives (`gray-*`, `indigo-*`) and the semantic tokens. Components use semantic names (`bg-primary`, `text-muted-foreground`, `border-border`); primitives only for illustration details (hairlines, the pulse line, numbers).

| Pair                                    | Ratio                     |
| --------------------------------------- | ------------------------- |
| `foreground` on `background`            | 17.3:1                    |
| `muted-foreground` on `background`      | 6.6:1 (6.4:1 on `subtle`) |
| `primary-foreground` on `primary`       | 11:1                      |
| `primary` text on `background`          | 10.7:1                    |
| `inverse-muted` on `inverse`            | 11.6:1                    |
| `indigo-400` large numerals on `subtle` | 4.2:1 (large text only)   |

`pnpm audit:a11y` checks contrast in Chromium; a new pairing must pass it.

## Layout

- Container `max-w-6xl` with 16/24/32px gutters (`CONTAINER`). Sections `py-20 md:py-28`.
- Section header: H2 (balanced) → lead (max 2xl), centered by default; text-heavy sections (Problem, Security) use a two-column layout with the heading left. **No eyebrow/kicker labels above headings**: the heading carries the section (removed 2026-12-01 in the impeccable polish pass).
- Vary the container by the content's job: Features are grouped rows (group title left, items with an inline indigo icon right), Pillars are hairline-topped columns, Security is a spec list (`dl`, term left, detail right). Don't turn every list into the same icon-well card grid.
- Grids collapse to one column on phones; every grid/flex child with long content gets `min-w-0`.
- The header is fixed and transparent; after 8px of scroll it gets the background at 85% with blur and a hairline.

## Components (in `src/app/landing/_components/`)

| Component      | Notes                                                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `section`      | Shared section shell (title, lead, reveal)                                                                                   |
| `form-preview` | The hero product mock; decorative (`aria-hidden`) with a `figcaption`                                                        |
| `brand-logo`   | Pulse mark + wordmark (same mark as the web app's placeholder logo)                                                          |
| `pulse-line`   | Heartbeat SVG, the app login's loop                                                                                          |
| `demo-form`    | The conversion form, inside the dark closing band (its heading carries the serif accent)                                     |
| `proof`        | Origin band under the hero: the founding story, the manual quote and two concrete facts (the only credential we may publish) |

Button styles live in `_constants/styles.ts`: `BUTTON_PRIMARY` (indigo), `BUTTON_SECONDARY` (white + border). Min height 44px; hero and form CTAs 48px.

## Do's and Don'ts

**Do**

- Keep one primary CTA per viewport; everything else is secondary or a text link.
- Show the product (the preview) rather than describe it with abstract art.
- Let whitespace do the separating; a hairline before a shadow.

**Don't**

- Add a second accent hue, gradients on text, glassmorphism, or dark mode.
- Use the serif for more than one phrase per heading, or anywhere small.
- Use stock photos of doctors, hospitals or patients; fake dashboards with invented metrics; or logos of institutions.
- Use real-looking patient data in mocks: keep it generic ("Hospital de día", "Colecistectomía laparoscópica"), never a name or DNI.
