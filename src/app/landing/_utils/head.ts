import { SITE_NAME, SITE_URL } from "~/app/_constants/site";
import { META } from "~/app/landing/_constants/landing-copy";
import { getStructuredData, serializeJsonLd } from "./structured-data";

/**
 * Escapes a string for use inside a double-quoted HTML attribute or text node.
 *
 * @param value - Raw text.
 * @returns HTML-safe text.
 */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Renders the SEO head for the landing: title, description, canonical,
 * Open Graph, Twitter card and JSON-LD, all with absolute URLs.
 *
 * @returns HTML to inject into `<head>`.
 */
export function renderHead() {
  const title = escapeHtml(META.title);
  const description = escapeHtml(META.description);
  const url = `${SITE_URL}/`;
  const image = `${SITE_URL}/og.png`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(META.ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<link rel="alternate" type="text/markdown" title="${SITE_NAME} para LLMs" href="${SITE_URL}/llms.txt" />`,
    `<script type="application/ld+json">${serializeJsonLd(getStructuredData())}</script>`,
  ].join("\n    ");
}
