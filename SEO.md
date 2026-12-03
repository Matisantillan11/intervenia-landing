# SEO — agent guide

**Read when** the change touches copy, sections, head tags, structured data, `llms.txt`, the OG image, or sitemap/robots.

The landing is one page, prerendered at build time (`scripts/prerender.mjs`), in Spanish (Argentina). Search engines and LLMs must get the full pitch without running JavaScript.

## Rules

### Head (`src/app/landing/_utils/head.ts`)

- Title and description come from `META` in `landing-copy.ts`. Title ≤ 60 chars, `Intervenia — <what it is>`; description ~150–160 chars, says what it does and for whom.
- Every absolute URL is built from `SITE_URL` (`~/app/_constants/site`). Never hard-code a domain or `localhost`. The build warns when `VITE_SITE_URL` is unset.
- `og:locale` is `es_AR`; `<html lang="es-AR">`; JSON-LD `inLanguage: "es-AR"`.
- The OG image is `public/og.png` (1200×630). Regenerate it with `pnpm og:image` when the hero headline changes.

### Content

- Everything indexable renders in the prerendered HTML. Never fetch copy on the client.
- One `<h1>` (the hero promise). Section titles are `h2`s that read well on their own ("Datos clínicos, tratados como tales."), items are `h3`s.
- Use the words buyers search for: "registro de intervenciones", "anestesia", "ficha anestésica", "consentimiento informado", "nomenclador", "servicio de anestesia". Naturally, no keyword stuffing.
- Descriptive link text; images (if any are added) get `alt`, `width` and `height`.

### Structured data & LLMs

- JSON-LD (`_utils/structured-data.ts`): `WebSite`, `SoftwareApplication` (`HealthApplication`, `Web`), `FAQPage`. Add schema only for real entities: no `AggregateRating`, `Review` or `Offer` until they exist (see `PRODUCT.md`).
- Always serialize with `serializeJsonLd` (escapes `<`).
- `llms.txt` (`_utils/llms-txt.ts`) is the whole page as Markdown. **A new section must be added there too.** FAQ items feed both `FAQPage` and `llms.txt` automatically.

### Sitemap & robots

- `scripts/prerender.mjs` writes `sitemap.xml` (one URL) and `robots.txt` (allow all + sitemap). A new page means a new prerendered route and a sitemap entry — ask first, the site is single-page by design.

## Stop and ask

- Adding a second page/route, or changing the canonical URL.
- Adding structured data types beyond the three above.
- Blocking anything in `robots.txt`.

## Verify before done

```bash
pnpm test        # head, JSON-LD and llms.txt specs
pnpm build       # dist/index.html must contain the full copy; check dist/llms.txt
grep -c "<h2" dist/index.html
```
