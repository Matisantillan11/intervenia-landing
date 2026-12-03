// Renders public/og.png (1200×630) with Chromium from the brand mark, font and headline.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const font = async (path) =>
  (await readFile(`${root}node_modules/${path}`)).toString("base64");
const sans = await font(
  "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
);
const serif = await font(
  "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
);
const mark = await readFile(`${root}public/favicon.svg`, "utf8");

const html = `<!doctype html><html><head><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${sans}) format("woff2");font-weight:100 900}
@font-face{font-family:I;src:url(data:font/woff2;base64,${serif}) format("woff2");font-style:italic}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fcfcfd radial-gradient(60% 60% at 85% 15%,#e6e6f1,transparent 70%);color:#17162b;font-family:S;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.brand{display:flex;align-items:center;gap:14px;font-weight:600;font-size:34px;letter-spacing:-.6px}
.brand svg{width:48px;height:48px}
h1{font-weight:600;font-size:80px;line-height:1.02;letter-spacing:-3.2px;max-width:960px}
em{font-family:I;font-weight:400;color:#353084;letter-spacing:-1px}
p{font-size:26px;color:#5a5972}
.pulse{position:absolute;left:0;right:0;top:440px;height:90px;color:#cbc9e6;z-index:-1}
</style></head><body>
<svg class="pulse" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none"><path d="M0 72H430l18-26 18 52 16-84 18 92 14-34h22l10-12 10 12H1200" stroke="currentColor" stroke-width="2"/></svg>
<div class="brand">${mark}Intervenia</div>
<h1>Cada intervención, registrada <em>como corresponde.</em></h1>
<p>Registro de intervenciones anestésicas para servicios de salud.</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await browser.close();
console.log("Wrote public/og.png");
