// Every internal link with a #fragment must point to an id that exists on the target page.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const root = process.argv[2];
const pages = {};
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) pages['/' + p.slice(root.length + 1).replace(/index\.html$/, '')] = readFileSync(p, 'utf8'); } })(root);
let bad = 0, n = 0;
for (const [url, html] of Object.entries(pages)) {
  for (const m of html.matchAll(/href="([^"]*#[^"]+)"/g)) {
    const [path, frag] = m[1].split('#');
    if (/^https?:|^mailto:/.test(path)) continue;
    const target = path === '' ? url : path.endsWith('/') ? path : path + '/';
    const t = pages[target];
    n++;
    if (!t) { console.log('missing page', url, '->', m[1]); bad++; continue; }
    if (!new RegExp(`id="${frag}"`).test(t)) { console.log('missing id', url, '->', m[1]); bad++; }
  }
}
console.log(`${n} fragment links checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
