# Motion — agent guide

**Read when** the change adds or touches an animation, a transition, a hover effect, scroll behavior or anything GSAP.
**Goal:** motion that supports reading — it reveals, connects and confirms. Sober, never playful; the audience is health professionals.

## Rules

### Where GSAP lives

- Import only from `~/utils/motion` (`gsap`, `useGSAP`, `ScrollTrigger`, `SplitText`, `EASE`, `MOTION_OK`). Never import `gsap` or its plugins directly elsewhere; a new plugin is registered once in `src/utils/motion/motion.ts`.
- Use `useGSAP(() => …, { scope })` so everything is reverted on unmount. Never `useEffect` + `gsap`.
- Query inside the scope (`gsap.utils.selector(scope)`) with `data-*` hooks (`data-reveal`, `data-intro-item`, `data-progress`…), not class names — classes are for styling.

### Reduced motion and no-JS

- Every animation runs inside `gsap.matchMedia().add(MOTION_OK, () => …)`. Under `prefers-reduced-motion: reduce` the page is static and complete.
- **The markup is the final state.** Animate _from_ hidden/offset _to_ the rendered state (`gsap.from`, `fromTo`), so the prerendered HTML, no-JS visitors and crawlers see everything.
- Only the hero may be pre-hidden before JS (`.js [data-intro]` in `globals.css`), with the 2.5s CSS fallback that reveals it if the bundle never runs. Don't add other pre-hidden content.
- **Below the fold, animate `opacity`, never `autoAlpha`/`visibility`.** Hidden-by-visibility content drops out of the Tab order, so keyboard users skip it. (`pnpm audit:a11y` fails if anything is left at opacity 0 after scrolling.)
- Auto-playing motion stops on its own in under 5 seconds (WCAG 2.2.2). No auto-advancing carousels, no parallax that moves text.
- **The two sanctioned loops** (decided 2026-12-02 by the product owner): the hero form preview ("carga" typed, held 3s, faded, typed again) and the pulse line (the app's login heartbeat, `animate-heartbeat`, 5s). Both are static under reduced motion, and the "Pausar animación" button under the preview pauses both (it sets `data-motion-paused` on `<html>`, which pauses the CSS loop; the preview's timeline is paused directly). Any new loop must join that same control — never add one without it.

### Feel

| Token          | Value                                           | Use                                   |
| -------------- | ----------------------------------------------- | ------------------------------------- |
| `EASE`         | `expo.out`                                      | Default for entrances                 |
| Reveal         | `opacity 0 → 1`, `y 32 → 0`, 1.1s, stagger 0.09 | Sections, cards (`data-reveal`)       |
| Hero headline  | words rise from a mask (SplitText), 1.2s        | `h1` only                             |
| Scrubbed fills | `ease: "none"`, `scrub: 0.6`                    | Progress rails (`data-progress`)      |
| Hover          | CSS `transition` 200–300ms, transform/shadow    | Cards, buttons (`motion-reduce:` off) |

- Animate only `transform`, `opacity`, `stroke-dashoffset` (and `scaleX` for bars). Never width/height/top/left or anything that reflows.
- Distances are small (≤ 48px), durations 0.5–1.4s, staggers ≤ 0.12s. If the visitor notices the animation more than the content, it's too much.
- One "show-off" moment per screen at most: the hero's form preview (typing + nomenclator match) is the product demo; everything else is a quiet reveal.

### Existing pieces

| What                  | Where                                                                             |
| --------------------- | --------------------------------------------------------------------------------- |
| Scroll reveals, rails | `src/app/landing/_hooks/use-scroll-reveal.ts` (mounted once in `page.tsx`)        |
| Hero intro timeline   | `_components/hero/hero.tsx`                                                       |
| Form preview "carga"  | `_components/form-preview/form-preview.tsx`                                       |
| Pulse line (loop)     | `_components/pulse-line` + `animate-heartbeat` in `globals.css` (same as the app) |
| Header scrolled state | `_components/site-header/site-header.tsx` (ScrollTrigger toggles `data-scrolled`) |

To animate a new block on scroll, add `data-reveal` to it — don't write a new trigger.

## Stop and ask

- A design asks for looping, auto-advancing, scroll-jacking or pinned/horizontal-scroll sections.
- An animation needs a new GSAP plugin or another animation library.

## Verify before done

```bash
pnpm test && pnpm build && pnpm audit:a11y   # audit checks reveals end visible and runs axe with reduced motion
```

Then view the page at 390px and 1440px with motion on, and once with reduced motion (DevTools → Rendering → `prefers-reduced-motion: reduce`).
