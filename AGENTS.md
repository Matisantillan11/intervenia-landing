# Intervenia landing — agent guide

The marketing site that sells **Intervenia**, the anesthesia intervention registry (product source: `../intervenia`). One page, in Spanish (Argentina, voseo), prerendered to static HTML. Its job is to explain the product to health professionals **and** turn visits into demo requests.

Vite 8 · React 19 · TypeScript strict · Tailwind 4 · GSAP 3 (`@gsap/react`, ScrollTrigger, SplitText, TextPlugin) · Vitest + Testing Library + axe-core · Playwright (audit, OG image). Package manager: **pnpm** (version pinned in `package.json`; Node from `.nvmrc`).

## Commands

| Task         | Command                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| Dev server   | `pnpm dev` (client-only render; the head/SEO tags exist only in builds)                                    |
| Types        | `pnpm check:types`                                                                                         |
| Lint         | `pnpm check:lint` (oxlint, incl. jsx-a11y)                                                                 |
| Format       | `pnpm check:format` (`pnpm format` to write)                                                               |
| Tests        | `pnpm test` (specs + axe in jsdom, as a reduced-motion visitor)                                            |
| Build        | `pnpm build` (client + SSR bundle → `scripts/prerender.mjs`)                                               |
| Browser a11y | `pnpm audit:a11y` after a build (axe incl. contrast at 320–1440px, overflow, keyboard, no-JS, GSAP reveal) |
| OG image     | `pnpm og:image` (rewrites `public/og.png` from the headline)                                               |

## Project documentation

Read only the docs whose bucket matches the task — the rest wastes context.

### Always read

- [`PRODUCT.md`](./PRODUCT.md) — what Intervenia does today, who buys it, the voice, and the claims we may and may not make. Read before writing or changing **any** copy.
- [`FOUNDATIONS.md`](./FOUNDATIONS.md) — the shared code rulebook (naming, one folder per component, kind folders, constants/types split, JSDoc on utils, testing bar). Read it with the **Vite mapping** below; Next.js-only rules don't apply.
- [`CONTRIBUTION.md`](./CONTRIBUTION.md) — branches, commits, PR evidence.

### Read when the task touches it

| Doc                                      | Read when the change touches…                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------ |
| [`DESIGN.md`](./DESIGN.md)               | Styling, tokens, layout, type, a new section's look                                  |
| [`MOTION.md`](./MOTION.md)               | Any animation, GSAP, scroll behavior, transitions, hover effects                     |
| [`ACCESSIBILITY.md`](./ACCESSIBILITY.md) | Any markup, focus, form, motion or color                                             |
| [`SEO.md`](./SEO.md)                     | Copy, sections, head tags, JSON-LD, `llms.txt`, OG image, sitemap/robots             |
| [`SECURITY.md`](./SECURITY.md)           | The demo form, env vars, external URLs, third-party scripts or embeds, headers, deps |
| [`DEPLOY.md`](./DEPLOY.md)               | `Dockerfile`, `docker-compose.yml`, `deploy/Caddyfile`, env vars in production       |
| [`MCP_SETUP.md`](./MCP_SETUP.md)         | Setting up the MCP servers in `mcp.json`                                             |

### Vite mapping of FOUNDATIONS

| FOUNDATIONS says                                | Here                                                                                                     |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `app/<feature>/`, `page.tsx` entry              | `src/app/landing/page.tsx`; its `_components/`, `_constants/`, `_hooks/`, `_types/`, `_utils/`           |
| `app/_constants/site-url`                       | `src/app/_constants/site.ts` (`SITE_URL`, `APP_URL`, `CONTACT_FORM_URL`, `CONTACT_EMAIL`, from `VITE_*`) |
| `metadata` / `sitemap.ts` / `robots.ts`         | `_utils/head.ts`, `_utils/structured-data.ts`, `_utils/llms-txt.ts` → `scripts/prerender.mjs`            |
| `next/font`, `next/image`, `next/link`          | `@fontsource*` imports in `globals.css`; plain `<img>`/`<a>`                                             |
| Server Components, Actions, tRPC, `server-only` | Not used: static page, no backend, no secrets                                                            |
| Wrapped third-party deps (`utils/<group>/`)     | GSAP is wrapped in `src/utils/motion/`: import `gsap`, `useGSAP`, `ScrollTrigger`… from `~/utils/motion` |
| Icons (`lucide-react`) in `components/icons/`   | Same folder, but icons are hand-copied Lucide paths (no `lucide-react` dependency), one file per icon    |
| Storybook story per `components/ui/` item       | No `components/ui/` here; behavior is covered by `page.spec.tsx` + `pnpm audit:a11y`                     |
| `~/` alias                                      | `~/*` → `src/*` (tsconfig + `vite.config.ts`)                                                            |

## Skills

- **`/create-draft-pr`** (`.claude/skills/create-draft-pr/`): the only way to open a PR (always draft, from `.github/pull_request_template.md`).
- **`/brand-setup`** (`.claude/skills/brand-setup/`): the only way to change palette, fonts, logo, favicon, manifest or OG image. Use it instead of hand-editing tokens, and suggest it when the final logo is ready (`PRODUCT.md` → Open business questions).
- **`impeccable`** (if installed): use it for design critique/polish passes, with `DESIGN.md` and `PRODUCT.md` as the source of truth.

## What was not carried over from Spar (on purpose)

| Spar file                                                | Why it's not here                                                                                                                                                                                                                       |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/HOW_TO_USE_TRPC.md`                                | No backend; the only network call is the demo form's POST.                                                                                                                                                                              |
| `docs/HOW_TO_TEST_SENTRY_INTEGRATION.md`, `…_POSTHOG.md` | No error tracking or analytics yet. Adding either is a third-party script: ask first (`SECURITY.md`), then write a `docs/HOW_TO_TEST_<tool>.md` and wrap it in `src/widgets/<tool>/` (FOUNDATIONS → Wrapping third-party dependencies). |
| `LICENSE.md`, `packages/create-spar`, `.spar.json`       | Spar's product files, not conventions.                                                                                                                                                                                                  |

## Non-negotiables

1. **All copy lives in `src/app/landing/_constants/landing-copy.ts`.** The page, `llms.txt` and the JSON-LD are built from it; never hard-code text in a component.
2. **Say only what Intervenia actually does** (see `PRODUCT.md` → Claims). Check new claims against `../intervenia` (PRODUCT.md, `apps/web`, `apps/api`). There are no customers, testimonials, logos, metrics, prices or certifications yet. Don't invent any, and never put a real patient or staff name (including from `~/Documents/intervenia-docs/`) on the page.
3. **Spanish (Argentina, voseo) for UI copy; English for code, comments and docs.**
4. **Mobile first.** Base classes for 320px, then `sm:`/`md:`/`lg:`. No horizontal scroll at 320px; grid/flex children that hold long content get `min-w-0`.
5. **WCAG 2.2 AA.** One `h1`, no skipped heading levels, skip link first, visible focus, 44px targets, decoration `aria-hidden`, labelled form controls.
6. **Motion supports, never gates.** All GSAP goes through `~/utils/motion` inside `gsap.matchMedia().add(MOTION_OK, …)`; the prerendered HTML is the final state; nothing hidden by `visibility` below the fold (see `MOTION.md`).
7. **SEO/LLM output stays complete.** Content renders in the prerendered HTML; a new section is added to `renderLlmsTxt()`; questions go in the FAQ constant (they feed `FAQPage` JSON-LD).
8. **`VITE_*` values ship to the browser.** Never put a secret in one. New env vars go in `.env.example` and `src/vite-env.d.ts`.
9. **Every section earns its place in the funnel:** it either builds trust or moves the visitor toward "Solicitar demo". Keep a CTA within one scroll on every screen size.
10. No `any`, no `@ts-ignore`. Ship a spec with behavior. If a rule is missing or ambiguous, stop and ask — then record the answer in the right doc.

## Git

Never commit, push or open a PR unless the user explicitly asks in this session. Leave changes in the working tree for review.

## Definition of done

- [ ] `pnpm check:types`, `pnpm check:lint`, `pnpm check:format`, `pnpm test`, `pnpm build`, `pnpm audit:a11y` all pass.
- [ ] Copy reviewed as a copywriter for health professionals: short sentences, concrete, sober, no hype, true to `../intervenia`.
- [ ] Viewed at 390px and 1440px, with motion **and** with reduced motion.
- [ ] Docs updated if you introduced or changed a convention.
