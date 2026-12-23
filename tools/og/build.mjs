// Renders the social preview images at 1200 x 630: public/og.png for the site, public/og/<slug>.png per page.
// Needs an installed Playwright. Edit the text below, then run: node tools/og/build.mjs
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const cards = {
  'og.png': ['I turn finance and fintech problems into clear requirements and working products.', 'Fintech, finance and enterprise technology'],
  'og/payment-requirements.png': ['Payment platform: asking about the exceptions first', 'Requirements work at SmartOSC'],
  'og/ba-documentation.png': ['BRD, user stories, use case and traceability', 'BA documentation samples'],
  'og/intelligent-finance-platform.png': ['Month-end close, from about a week to 2-3 hours', 'Intelligent Finance Platform, ATNS InfoTech'],
  'og/kip.png': ['Kip: a clear next step after a scam transfer', 'Personal project, working demo with simulated banks'],
  'og/floaty.png': ['Floaty: see your loan payment after the promo rate ends', 'Personal project, public working app'],
  'og/reset-readiness.png': ['Who may struggle when promotional loan rates end?', 'Reset readiness, SQL on synthetic data'],
  'og/office-survival.png': ['9 to 5: Office Survival', 'A playable browser game, side project'],
  'og/shotlist.png': ['Shotlist: plan the ad before you generate the video', 'Prototype, side project'],
};

const here = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(join(here, 'og.html')).href);
for (const [file, [title, note]] of Object.entries(cards)) {
  await p.evaluate(([t, n]) => {
    document.querySelector('h1').textContent = t;
    document.querySelector('.rule').textContent = n;
  }, [title, note]);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(here, '../../public', file) });
}
await b.close();
