# MCP Server Setup

This project ships an [`mcp.json`](./mcp.json) with the MCP servers we use. This doc explains each one.

## `context7` — no auth required

Up-to-date library docs. Use it before writing GSAP (ScrollTrigger, SplitText, `useGSAP`), Tailwind 4 or Vite 8 code you haven't used in this repo: their APIs changed recently and training data is often stale.

## `playwright` — no auth required

Drives a real browser. Use it to look at the page at 390px and 1440px, with and without `prefers-reduced-motion`, after `pnpm build && pnpm preview`. It doesn't replace `pnpm audit:a11y`.

## `clickup` — OAuth

Tickets referenced in branch names (`feat/issue-<id>-…`). Authenticate on first use through `/mcp` in Claude Code.

## Troubleshooting

- Run `/mcp` in Claude Code to see connection status per server and surface auth errors.
- Never paste real tokens into commits, PR descriptions, or issue comments — if one leaks, revoke/rotate it immediately.
