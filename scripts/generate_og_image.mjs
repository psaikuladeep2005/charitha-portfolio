/**
 * Regenerates src/app/opengraph-image.png (1200x630) from scripts/og-template.html.
 * Usage (requires playwright + chromium):
 *   npm install -D playwright && npx playwright install chromium
 *   node scripts/generate_og_image.mjs
 */
import { fileURLToPath } from "node:url";
import path from "node:path";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatePath = path.join(__dirname, "og-template.html");
const outputPath = path.join(__dirname, "..", "src", "app", "opengraph-image.png");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(`file://${templatePath}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: outputPath });
await browser.close();
console.log(`Generated ${outputPath}`);
