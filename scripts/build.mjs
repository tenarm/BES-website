import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_PAGES } from "../src/content/pages.mjs";
import { renderPage, renderSitemap, STYLESHEET_FILES } from "../src/templates/shell.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_ROOT = path.resolve(__dirname, "..");

async function collectFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((entry) => {
        const fullPath = path.join(dir, entry.name);
        return entry.isDirectory() ? collectFiles(fullPath) : fullPath;
      })
  );
  return nested.flat();
}

async function computeAssetVersion() {
  const hash = crypto.createHash("sha256");
  for (const sheet of STYLESHEET_FILES) {
    hash.update(await fs.readFile(path.join(WEBSITE_ROOT, "styles", sheet)));
  }
  const jsFiles = await collectFiles(path.join(WEBSITE_ROOT, "src"));
  for (const file of jsFiles) {
    if (file.endsWith(".js")) {
      hash.update(await fs.readFile(file));
    }
  }
  return hash.digest("hex").slice(0, 8);
}

async function build() {
  const assetVersion = await computeAssetVersion();

  for (const page of ALL_PAGES) {
    const outDir = page.slug ? path.join(WEBSITE_ROOT, page.slug) : WEBSITE_ROOT;
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, "index.html"), renderPage(page, { assetVersion }), "utf8");
  }

  await fs.writeFile(path.join(WEBSITE_ROOT, "sitemap.xml"), renderSitemap(ALL_PAGES), "utf8");
  console.log(`Built ${ALL_PAGES.length} HTML pages and sitemap.xml (assets v=${assetVersion}).`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
