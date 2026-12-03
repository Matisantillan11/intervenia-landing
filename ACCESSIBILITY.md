# Accessibility — agent guide

**Read when** the change touches any UI: markup, components, the demo form, focus, motion or color.
**Target:** WCAG 2.2 AA. The audience includes professionals of all ages, often on a phone. A change with new accessibility violations is not done.

## Rules

### Structure

- Use the native element. Actions are `<button>`; navigation is `<a href>`.
  - ❌ `<div onClick={open}>Ver más</div>` ✅ `<button type="button" onClick={open}>Ver más</button>`
- The page has exactly one `<main id="main">` and one `<h1>` (the hero). Heading levels never skip (`h2` → `h4` ❌). Every `<section>` is `aria-labelledby` its `h2`.
- The "Saltar al contenido" skip link is the first focusable element and points to `#main`.
- Don't change `<html lang="es-AR">` in `index.html`.
- Disclosures (FAQ) use native `<details>/<summary>`; don't rebuild them with JS.

### Keyboard & focus

- Everything works with the keyboard alone. Never use a positive `tabIndex`.
- Never remove focus styles without a visible replacement: use `FOCUS_RING` from `_constants/styles.ts` (`outline-none` + `focus-visible:ring-2`). On the dark band, ring and offset switch to the inverse colors (see `BUTTON_INVERSE`).
- Targets are at least 44×44px (`min-h-11`), links in nav and footer included.
- Content below the fold must stay in the Tab order while animated: animate `opacity`, never `visibility`/`autoAlpha` (see `MOTION.md`).

### Names & labels

- Every form control has a visible `<label htmlFor>`. A placeholder is not a label. Optional fields say "(opcional)" in the label.
- Form results are announced: the demo form's status lives in an `<output>` (implicit `role="status"`), and replaces the note instead of adding a line.
- Icons next to text, decorative SVGs, the pulse line and the step numbers are `aria-hidden`. Icon-only links/buttons need an `aria-label`.
- The product preview is decorative (`aria-hidden`) and described once by a `figcaption` (`sr-only`).
- Link text names the destination. ❌ "Click acá" ✅ "Solicitar una demo".

### Visual & motion

- Text contrast ≥ 4.5:1 (≥ 3:1 for large text ≥ 24px, icons, borders, focus rings). Use `DESIGN.md` tokens; new pairings must pass `pnpm audit:a11y`.
- Never use color alone to convey meaning; add text or an icon (e.g. the form's error text, not just red).
- Every animation is off under `prefers-reduced-motion` (`gsap.matchMedia` with `MOTION_OK`, `motion-reduce:` in Tailwind). Auto-playing motion stops within 5 seconds.
- Layout works at 320px with no horizontal scroll and text zoomed to 200%.

### Tests

- In specs, query by role and accessible name: `getByRole("button", { name: DEMO.cta })`, `getByLabelText(...)`. Failing to find something by role is itself an a11y bug.
- `page.spec.tsx` runs axe in jsdom (no contrast); `pnpm audit:a11y` runs axe with contrast in Chromium at 320/390/768/1440px, checks the skip link, the FAQ with Enter, the no-JS render and that no animated element stays hidden.

## Stop and ask

- An axe violation you can't fix without changing a design token or the visual design.
- You believe an axe rule is a false positive. Don't disable it on your own.
- The design asks for something that breaks a rule above (no visible label, color-only state, auto-advancing carousel).

## Verify before done

```bash
pnpm check:lint        # jsx-a11y rules
pnpm test              # specs + axe
pnpm build && pnpm audit:a11y
CHANGED=$(git status --porcelain -uall | awk '{print $NF}' | grep -E '\.tsx?$')   # files you touched
echo "$CHANGED" | xargs grep -nE "<(div|span)[^>]*onClick" /dev/null   # expect none
echo "$CHANGED" | xargs grep -nE "tabIndex=\{?[1-9]" /dev/null        # expect none
echo "$CHANGED" | xargs grep -n "autoAlpha" /dev/null                  # only the hero intro may use it
```

Then state in your summary that you did a keyboard-only pass of the changed UI (Tab, Shift+Tab, Enter/Space), or that you couldn't run one.
