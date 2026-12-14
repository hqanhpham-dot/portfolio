// Prints tools/cv/cv.html to public/cv/Pham-Hoang-Quynh-Anh-CV.pdf with headless Chromium (Playwright).
// Playwright is not a project dependency; run with any installed copy, e.g. npx -y playwright@1 ... or a global install.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../public/cv/Pham-Hoang-Quynh-Anh-CV.pdf');
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(pathToFileURL(join(here, 'cv.html')).href);
await p.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: false });
console.log('written', out);
await b.close();
