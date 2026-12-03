// WCAG contrast checks for the brand-setup skill.
//   node contrast.mjs "#27211b" "#ffffff"   → ratio for one pair
//   node contrast.mjs src/app/globals.css   → audits every semantic pair of the landing; exits 1 on failure
import fs from "node:fs";

// [foreground token, background token, minimum ratio]
const PAIRS = [
  ["foreground", "background", 4.5],
  ["foreground", "surface", 4.5],
  ["foreground", "subtle", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "surface", 4.5],
  ["muted-foreground", "subtle", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["primary", "background", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["inverse-foreground", "inverse", 4.5],
  ["inverse-muted", "inverse", 4.5],
  ["success-700", "surface", 4.5],
  ["destructive", "surface", 4.5],
  ["ring", "background", 3],
];

/**
 * @param {string} hex - `#rgb` or `#rrggbb`.
 * @returns {number} WCAG relative luminance.
 */
function luminance(hex) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * @param {string} a - Hex color.
 * @param {string} b - Hex color.
 * @returns {number} Contrast ratio (1–21), rounded to 2 decimals.
 */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

/**
 * Reads `--color-*` declarations from a CSS block body.
 *
 * @param {string} body - CSS text inside one block.
 * @returns {Record<string, string>} Token name (without `--color-`) → raw value.
 */
function readTokens(body) {
  return Object.fromEntries(
    [...body.matchAll(/--color-([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].trim(),
    ]),
  );
}

/**
 * Resolves `var(--color-x)` chains down to a hex value.
 *
 * @param {string} name - Token name.
 * @param {Record<string, string>} tokens - All tokens in scope.
 * @returns {string | undefined} Hex color, or undefined if unresolvable/non-hex.
 */
function resolve(name, tokens, seen = new Set()) {
  const value = tokens[name];
  if (!value || seen.has(name)) return undefined;
  const ref = value.match(/^var\(--color-([\w-]+)\)$/);
  if (ref) return resolve(ref[1], tokens, seen.add(name));
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : undefined;
}

function audit(cssPath) {
  const css = fs.readFileSync(cssPath, "utf8");
  const light = readTokens(css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? "");
  const darkBody = css.match(/\.dark\s*\{([\s\S]*?)\n\}/)?.[1];
  const themes = { light };
  if (darkBody) themes.dark = { ...light, ...readTokens(darkBody) };

  let failed = 0;
  for (const [theme, tokens] of Object.entries(themes)) {
    console.log(`\n${theme}`);
    for (const [fg, bg, min] of PAIRS) {
      const [a, b] = [resolve(fg, tokens), resolve(bg, tokens)];
      if (!a || !b) {
        console.log(
          `  ?    ${fg} on ${bg}: not a resolvable hex value — check manually`,
        );
        continue;
      }
      const ratio = contrast(a, b);
      const ok = ratio >= min;
      if (!ok) failed++;
      console.log(
        `  ${ok ? "pass" : "FAIL"} ${fg} on ${bg}: ${ratio}:1 (min ${min}:1) ${a} / ${b}`,
      );
    }
  }
  process.exitCode = failed ? 1 : 0;
}

const [first, second] = process.argv.slice(2);
if (first?.endsWith(".css")) audit(first);
else if (first && second) console.log(`${contrast(first, second)}:1`);
else if (first !== "--self-check")
  console.log(
    'Usage: node contrast.mjs <css-file> | node contrast.mjs "#fg" "#bg"',
  );

if (first === "--self-check") {
  console.assert(
    contrast("#000000", "#ffffff") === 21,
    "black/white must be 21:1",
  );
  console.assert(
    contrast("#777777", "#ffffff") === 4.48,
    "#777/white must be 4.48:1",
  );
  console.log("self-check ok");
}
