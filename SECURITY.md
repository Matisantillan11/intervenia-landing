# Security — agent guide

**Read when** the change touches: the demo form, environment variables, external URLs, third-party scripts or embeds (analytics, chat widgets, calendars, video), HTTP headers, or dependencies.

This is a static site with no backend and no secrets, selling a product that handles clinical data. Its security surface is small, but a careless script or form here damages the trust the product sells.

## Rules

### Secrets & env vars

- Every `VITE_*` value is inlined into the public bundle. **Never put a secret in one** (API keys with write access, tokens, passwords). Form endpoints and public emails are fine.
- Every new env var goes in `.env.example` (empty value, one-line comment) and in `src/vite-env.d.ts`. Read them only in `src/app/_constants/site.ts`.
- Never commit `.env*` files other than `.env.example`.

### The demo form (personal data)

- It collects name, work email, institution, role and a message — **never** patient data. Don't add fields that invite it (DNI, historia clínica, file uploads).
- It posts `FormData` to `VITE_CONTACT_FORM_URL` (a third-party form backend). Keep: the honeypot field (`_gotcha`), `required`/`type="email"` client checks, and `maxLength` on free text. Server-side validation and spam filtering are the backend's job — configure them there.
- Don't log form contents, don't store them in `localStorage`, don't send them to analytics.
- Show a generic error to the visitor; never render the backend's raw error body.

### Output & URLs

- `dangerouslySetInnerHTML` is forbidden. The only raw HTML is the JSON-LD built in `_utils/head.ts`, escaped with `serializeJsonLd` (escapes `<`), and text escaped with `escapeHtml`.
- External links come from constants, never from query params or user input. Only `https:`, `mailto:` and in-page `#` hrefs; never `javascript:`.
- Links that open a new tab get `rel="noopener noreferrer"`.

### Third-party scripts

- No third-party script, iframe or pixel without asking (analytics, chat, Calendly, YouTube…). When approved: load it from the vendor's official URL, consent-aware if it sets cookies, and document it here and in `PRODUCT.md`.
- The only inline script is the one-line `html.js` class setter in `index.html`. Don't add more inline scripts; it would block a strict CSP later.

### Headers & hosting

- Production runs as a container (`Dockerfile`) serving `dist/` with Caddy on `127.0.0.1:3100`, behind the VPS's host Caddy (see `DEPLOY.md`). The security headers live in `deploy/Caddyfile`: HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Don't remove or weaken them.
- The container is read-only, drops all capabilities and publishes only on loopback (`docker-compose.yml`). Never publish a port on `0.0.0.0`: Docker bypasses `ufw`.
- There is no CSP yet. Adding one requires allowing the inline `html.js` script by hash and `connect-src` for the form backend; ask first.

### Dependencies

- Don't add a package for something the platform or a few lines can do.
- Install with `pnpm add <pkg>` only; `pnpm-lock.yaml` changes in the same diff.

### Repository & licensing

- **Keep this repository private.** `FOUNDATIONS.md`, `CONTRIBUTION.md`, the PR template and the skills come from the Spar boilerplate, whose license (`../spar/LICENSE.md` §2) forbids publishing it, or a substantial part of it, in a public repository.

### Reporting a vulnerability

Don't open a public issue. Contact the maintainers privately with steps to reproduce. A vulnerability found in the Intervenia app goes to the `intervenia` repo's maintainers, not here.

## Stop and ask

- Adding a third-party script, embed, cookie, or analytics.
- Adding a form field, or changing where the form posts.
- Exposing a new `VITE_*` variable.
- Adding a dependency.
- Changing `deploy/Caddyfile`, `Dockerfile` or `docker-compose.yml`.
- You found an existing vulnerability outside your task. Report it in your summary; don't silently fix or ignore it.

## Verify before done

```bash
CHANGED=$(git status --porcelain -uall | awk '{print $NF}' | grep -E '\.(tsx?|html)$')
echo "$CHANGED" | xargs grep -n "dangerouslySetInnerHTML" /dev/null          # expect none
echo "$CHANGED" | xargs grep -n "javascript:" /dev/null                      # expect none
git status --porcelain -uall | grep -E "\.env" | grep -v example            # expect none
pnpm audit --prod      # only if dependencies changed; report high/critical advisories
```
