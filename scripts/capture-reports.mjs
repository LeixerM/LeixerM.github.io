/**
 * Captures a viewport screenshot of each project's live test report into
 * src/assets/reports/<id>.png. Run manually when a report changes:
 *
 *   node scripts/capture-reports.mjs
 *
 * Uses the Chromium bundled with @playwright/test (`npx playwright install chromium`).
 */
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const outputDir = fileURLToPath(new URL('src/assets/reports/', root));
const projects = JSON.parse(await readFile(new URL('src/content/projects.json', root), 'utf8'));

/**
 * Some report URLs are an index that links to several reports; capture the most visual one.
 * Keys are project ids, values are paths relative to the project's `reportUrl`.
 */
const captureOverrides = {
  // The index links to Karate and Serenity; the Serenity overview shows the result charts.
  Proyecto_DemoBlaze_E2E: 'serenity/index.html',
};

const VIEWPORT = { width: 1280, height: 800 };
/** Short settle time after `load` so charts finish their entry animation (no networkidle). */
const SETTLE_MS = 2500;

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: VIEWPORT, reducedMotion: 'reduce' });
const page = await context.newPage();
let failures = 0;

try {
  for (const project of projects) {
    if (!project.reportUrl) continue;
    const target = new URL(captureOverrides[project.id] ?? '', project.reportUrl).href;
    const file = `${outputDir}${project.id}.png`;
    try {
      await page.goto(target, { waitUntil: 'load', timeout: 60_000 });
      await page.waitForTimeout(SETTLE_MS);
      await page.screenshot({ path: file });
      console.log(`captured ${project.id} <- ${target}`);
    } catch (error) {
      failures += 1;
      console.error(`failed ${project.id} <- ${target}: ${error.message}`);
    }
  }
} finally {
  await browser.close();
}

if (failures > 0) process.exitCode = 1;
