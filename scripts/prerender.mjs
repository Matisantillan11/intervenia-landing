// Prerenders the landing into dist/index.html and writes robots.txt,
// sitemap.xml and llms.txt from the same source, so crawlers and LLMs get
// full content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const server = await import(
  pathToFileURL(`${root}dist-server/entry-server.js`).href
);

if (server.SITE_URL.includes("localhost")) {
  console.warn(
    "⚠ VITE_SITE_URL is not set: canonical, OG and sitemap URLs point to localhost.",
  );
}

if (!server.CONTACT_FORM_URL) {
  console.warn(
    "⚠ VITE_CONTACT_FORM_URL is not set: the demo form has nowhere to post.",
  );
}

if (!server.APP_URL) {
  console.warn('⚠ VITE_APP_URL is not set: every "Ingresar" link is hidden.');
}

const template = await readFile(`${dist}/index.html`, "utf8");
const html = template
  .replace("<!--app-head-->", server.renderHead())
  .replace("<!--app-html-->", server.render());
await writeFile(`${dist}/index.html`, html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${server.SITE_URL}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
);
await writeFile(
  `${dist}/robots.txt`,
  `User-agent: *
Allow: /

Sitemap: ${server.SITE_URL}/sitemap.xml
`,
);
await writeFile(`${dist}/llms.txt`, server.renderLlmsTxt());
await rm(`${root}dist-server`, { recursive: true, force: true });
console.log("Prerendered index.html, sitemap.xml, robots.txt, llms.txt");
