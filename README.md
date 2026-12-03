# Intervenia — landing

The landing page that sells [Intervenia](../intervenia), the anesthesia intervention registry. Vite + React + Tailwind + GSAP, prerendered to static HTML with full SEO, JSON-LD and `llms.txt`. Copy in Spanish (Argentina).

```bash
nvm use && corepack enable
pnpm install
cp .env.example .env.local   # VITE_SITE_URL, VITE_APP_URL, VITE_CONTACT_FORM_URL, VITE_CONTACT_EMAIL
pnpm dev                     # http://localhost:5173
pnpm build                   # dist/: index.html (prerendered), robots.txt, sitemap.xml, llms.txt, og.png
pnpm audit:a11y              # axe + contrast at 320–1440px, overflow, keyboard, no-JS, motion
```

Production: a container next to the Intervenia stack on the VPS — see [DEPLOY.md](./DEPLOY.md). Or deploy `dist/` to any static host. Set the `VITE_*` variables in the host's build environment: canonical, OG, sitemap and `llms.txt` URLs are built from `VITE_SITE_URL` at build time, and the demo form posts to `VITE_CONTACT_FORM_URL` (e.g. a Formspree endpoint).

Working with an AI agent: start at [AGENTS.md](./AGENTS.md) (`CLAUDE.md` points to it).

| Doc                                    | What it governs                                     |
| -------------------------------------- | --------------------------------------------------- |
| [PRODUCT.md](./PRODUCT.md)             | What we sell, to whom, the voice, allowed claims    |
| [FOUNDATIONS.md](./FOUNDATIONS.md)     | Code conventions (shared with the Spar boilerplate) |
| [DESIGN.md](./DESIGN.md)               | Visual system and tokens                            |
| [MOTION.md](./MOTION.md)               | GSAP and animation rules                            |
| [ACCESSIBILITY.md](./ACCESSIBILITY.md) | WCAG 2.2 AA rules and checks                        |
| [SEO.md](./SEO.md)                     | Head, structured data, `llms.txt`                   |
| [SECURITY.md](./SECURITY.md)           | Form, env vars, third-party scripts, headers        |
| [CONTRIBUTION.md](./CONTRIBUTION.md)   | Branches, commits, PR evidence                      |
| [MCP_SETUP.md](./MCP_SETUP.md)         | MCP servers for agents                              |

## Reporting a vulnerability

Don't open a public issue. Contact the maintainers privately with steps to reproduce.

This repository must stay **private**: its agent guides come from the Spar boilerplate, whose license forbids publishing them.
