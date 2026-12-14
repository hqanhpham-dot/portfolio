// Renders tools/og/og.html to public/og.png at 1200 x 630. Needs an installed Playwright.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(join(here, 'og.html')).href);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: join(here, '../../public/og.png') });
await b.close();
