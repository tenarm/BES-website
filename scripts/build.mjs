import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_PAGES } from "../src/content/pages.mjs";
import { renderPage, renderSitemap } from "../src/templates/shell.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_ROOT = path.resolve(__dirname, "..");

async function build() {
  for (const page of ALL_PAGES) {
    const outDir = page.slug ? path.join(WEBSITE_ROOT, page.slug) : WEBSITE_ROOT;
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, "index.html"), renderPage(page), "utf8");
  }

  await fs.writeFile(path.join(WEBSITE_ROOT, "sitemap.xml"), renderSitemap(ALL_PAGES), "utf8");
  console.log(`Built ${ALL_PAGES.length} HTML pages and sitemap.xml.`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
