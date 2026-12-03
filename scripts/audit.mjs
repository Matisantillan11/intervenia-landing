// Audits the production build in Chromium: axe (incl. color contrast) at
// phone → desktop widths, no horizontal scroll, keyboard FAQ, no-JS content,
// and that GSAP leaves nothing hidden once a visitor has scrolled the page.
// Run after `pnpm build`. Screenshots go to SCREENSHOT_DIR when set.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const PORT = 4319;
const URL = `http://localhost:${PORT}/`;
const WIDTHS = [320, 390, 768, 1440];
const axeSource = await readFile(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);

const server = spawn(
  "pnpm",
  ["exec", "vite", "preview", "--port", String(PORT), "--strictPort"],
  { stdio: "ignore" },
);
const failures = [];

try {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(URL);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  const browser = await chromium.launch();

  for (const width of WIDTHS) {
    // axe runs on the settled page: reduced motion, so no element is mid-animation.
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: [
            "wcag2a",
            "wcag2aa",
            "wcag21aa",
            "wcag22aa",
            "best-practice",
          ],
        })
      ).violations.map(
        (v) =>
          `${v.id} (${v.nodes.length}): ${v.nodes
            .slice(0, 3)
            .map((n) => n.target.join(" "))
            .join(" | ")}`,
      ),
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    violations.forEach((v) => failures.push(`${width}px axe ${v}`));
    if (overflow > 0)
      failures.push(`${width}px horizontal scroll: ${overflow}px`);
    await page.close();

    // With motion on, scroll through like a reader; every reveal must end visible.
    const moving = await browser.newPage({ viewport: { width, height: 900 } });
    await moving.goto(URL, { waitUntil: "networkidle" });
    for (
      let y = 0;
      y < (await moving.evaluate(() => document.body.scrollHeight));
      y += 400
    ) {
      await moving.evaluate((top) => window.scrollTo(0, top), y);
      await moving.waitForTimeout(60);
    }
    await moving.waitForTimeout(1500);
    const hidden = await moving.evaluate(
      () =>
        [...document.querySelectorAll("[data-reveal], [data-intro]")].filter(
          (el) =>
            getComputedStyle(el).opacity === "0" ||
            getComputedStyle(el).visibility === "hidden",
        ).length,
    );
    if (hidden)
      failures.push(`${width}px ${hidden} animated elements left hidden`);
    await moving.evaluate(() => window.scrollTo(0, 0));
    await moving.waitForTimeout(300);
    if (process.env.SCREENSHOT_DIR)
      await moving.screenshot({
        path: `${process.env.SCREENSHOT_DIR}/landing-${width}.png`,
        fullPage: true,
      });
    await moving.close();
  }

  // Keyboard: skip link first, FAQ toggles with Enter, focus is visible.
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto(URL);
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent);
  if (first !== "Saltar al contenido")
    failures.push(`first Tab focused "${first}", not the skip link`);
  const summary = page.locator("summary").first();
  await summary.focus();
  const ring = await summary.evaluate((el) => getComputedStyle(el).boxShadow);
  if (!ring || ring === "none")
    failures.push("summary has no visible focus ring");
  await page.keyboard.press("Enter");
  if (!(await summary.evaluate((el) => el.parentElement.open)))
    failures.push("FAQ does not open with Enter");

  // Without JavaScript, the prerendered HTML carries the full content.
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const raw = await noJs.newPage();
  await raw.goto(URL);
  const h2s = await raw.locator("h2").count();
  // One h2 per section: origen, problema, producto, por qué, cómo empezar, seguridad, preguntas, demo.
  if (h2s < 8) failures.push(`no-JS page has only ${h2s} h2s`);
  await browser.close();
} finally {
  server.kill();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(
  `Audit passed at ${WIDTHS.join(", ")}px: axe clean, no horizontal scroll, keyboard OK, prerendered.`,
);
