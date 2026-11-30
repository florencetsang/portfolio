/**
 * Captures a fresh screenshot of every project's live site.
 *
 *   npm run screenshots              # all projects
 *   npm run screenshots -- panorist  # just one project (folder name)
 *
 * Reads `liveUrl` from src/content/projects/<slug>/en.md and saves
 * src/content/projects/<slug>/screenshot.png.
 * Set `screenshotUrl:` in the frontmatter to capture a different page than liveUrl.
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve('src/content/projects');
const only = process.argv.slice(2);

const field = (md, name) => md.match(new RegExp(`^${name}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1]?.trim();

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1.5,
  colorScheme: 'light',
  // A spot on the Hong Kong tram line, so location-aware apps render a real state.
  geolocation: { latitude: 22.2833, longitude: 114.1555 },
  permissions: ['geolocation'],
});

let failed = 0;
for (const slug of await readdir(root)) {
  if (only.length && !only.includes(slug)) continue;
  const file = path.join(root, slug, 'en.md');
  if (!existsSync(file)) continue;
  const md = await readFile(file, 'utf8');
  const target = field(md, 'screenshotUrl') ?? field(md, 'liveUrl');
  if (!target) {
    console.log(`- ${slug}: no liveUrl, skipped`);
    continue;
  }
  const page = await context.newPage();
  try {
    await page.goto(target, { waitUntil: 'networkidle', timeout: 45_000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(root, slug, 'screenshot.png') });
    console.log(`✓ ${slug}: ${target}`);
  } catch (error) {
    failed++;
    console.error(`✗ ${slug}: ${error.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
process.exit(failed ? 1 : 0);
