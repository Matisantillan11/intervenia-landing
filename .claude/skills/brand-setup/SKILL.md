---
name: brand-setup
description: Changes the Intervenia landing's brand — palette, fonts, radius, logo, favicon, manifest, OG image and DESIGN.md — from the user's brand material, with every text/fill pair checked for WCAG AA contrast. Ported from the Spar boilerplate's brand-setup, adapted to this Vite landing (light only, no Storybook). Use when the user wants to rebrand, adopt the final logo, or change design tokens.
argument-hint: [--keep-palette]
allowed-tools: Read Edit Write Bash Glob AskUserQuestion WebFetch
effort: medium
---

# brand-setup (Intervenia landing)

Change the brand from **the user's material**, never from taste alone. Order of authority:

1. **Intervenia's own brand**: indigo `#353084`, Geist, the pulse mark — from `../intervenia/PRODUCT.md` → Brand Commitments and `../intervenia/apps/web/DESIGN.md`. Values there are used exactly.
2. **New material the user gives you** (guidelines, logo files, Figma, a site URL).
3. **Their references** (products they admire) — only to fill gaps and break ties; never copy another brand.

## Files you own in this skill

| File                                         | What changes                                                               |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| `src/app/globals.css`                        | Primitives (`gray-*`, `indigo-*`), semantic tokens, font imports, shadows  |
| `index.html`                                 | `theme-color`                                                              |
| `public/favicon.svg`, `manifest.webmanifest` | Mark and colors (`theme_color` = primary, `background_color` = background) |
| `_components/brand-logo/`                    | The mark + wordmark                                                        |
| `scripts/og-image.mjs` → `public/og.png`     | Fonts, colors, mark; then run `pnpm og:image`                              |
| `DESIGN.md`                                  | Frontmatter tokens and every prose section                                 |

Never restyle components to fit the brand: components use semantic tokens; if one looks wrong, fix the token.

## 1. Read first

`DESIGN.md`, `PRODUCT.md` (Open business questions), `src/app/globals.css`, `index.html`, `public/manifest.webmanifest`, and the product's `../intervenia/apps/web/DESIGN.md` and `components/brand-logo/`. The landing must stay recognizably the same brand as the app.

## 2. Gather material

Ask (one `AskUserQuestion`, multi-select) what they have: brand guidelines, logo files (SVG preferred), a site, tokens, nothing new. Extract colors (exact hex), fonts, logo usage rules. For SVGs, read `fill`/`stroke`; SVGs that embed raster images (`<image href="data:image/png…">`, like the `Simbolo_*` files in `intervenia-docs`) are not usable as a logo — ask for a vector export.

Show a table of token → value → source (**exact** vs **inferred**) and get it confirmed before applying.

## 3. Derive tokens

- Keep the semantic token names in `globals.css` (`background`, `surface`, `subtle`, `foreground`, `muted-foreground`, `border`, `input`, `primary*`, `accent*`, `ring`, `inverse*`, `success-700`, `destructive`). Components rely on them.
- Brand scale `indigo-50…950` in HSL around the brand hex (keep it at the closest step; lightness targets 50→97%, 100→94%, 200→88%, 300→78%, 400→60%, 600 = brand, 700→32%, 800→24%, 900→19%, 950→12%).
- Neutrals: cool, faintly tinted toward the brand hue (`gray-*`).
- Hex only (the contrast script can't resolve `oklch()`/`rgb()`).
- Light only: don't add a dark theme without asking.
- Fonts: from `@fontsource` / `@fontsource-variable` (`pnpm add`), imported in `globals.css`. Licensed fonts: ask for `.woff2` files; never download them yourself.

## 4. Apply

Edit the files in the table above, then rewrite `DESIGN.md` (frontmatter + Colors table with real ratios + Do's/Don'ts) and record the decision in `PRODUCT.md` → Open business questions (e.g. "Logo: adopted on <date>").

## 5. Verify

```bash
node .claude/skills/brand-setup/contrast.mjs src/app/globals.css   # must exit 0
pnpm og:image
pnpm check:types && pnpm check:lint && pnpm test && pnpm build && pnpm audit:a11y
```

If a pair fails, adjust **derived** tokens first. If the only fix changes an exact brand color, **stop and ask** with both options and their ratios.

## 6. Report

Sources used; exact vs derived values; final primary/background/foreground hexes; every contrast adjustment (before/after); what's still open (font license, logo variants).
