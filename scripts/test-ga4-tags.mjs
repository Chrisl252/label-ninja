// Asserts exactly one GA4 tag (G-PCRCH56PCP) per html page, loaded in <head>, config after js, robots does not block gtag.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const ID = 'G-PCRCH56PCP';
const files = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) { if (!['vendor', 'assets'].includes(n)) walk(p); } else if (n.endsWith('.html')) files.push(p); } })(pub);
let fail = 0;
const bad = (f, m) => { fail++; console.error('FAIL', f.replace(pub, ''), m); };
const count = (s, re) => (s.match(re) || []).length;
for (const f of files) {
  const h = readFileSync(f, 'utf8');
  const head = h.slice(0, h.indexOf('</head>'));
  if (count(h, /googletagmanager\.com\/gtag\/js\?id=/g) !== 1) bad(f, 'gtag.js include count != 1');
  if (h.split('gtag/js?id=' + ID).length - 1 !== 1) bad(f, 'wrong or missing measurement id in loader');
  if (h.split("gtag('config','" + ID + "'").length - 1 !== 1) bad(f, 'config call count != 1');
  if (count(h, /G-[A-Z0-9]{8,}/g) !== 2) bad(f, 'unexpected extra measurement ids');
  if (/googletagmanager\.com\/gtm\.js/.test(h)) bad(f, 'GTM present');
  if (!head.includes(ID)) bad(f, 'tag not in <head>');
  if (head.indexOf('gtag/js') > head.indexOf("gtag('config'")) bad(f, 'config before loader');
}
const robots = readFileSync(join(pub, 'robots.txt'), 'utf8');
if (/disallow:\s*\/?(js|\*\.js)?\s*$/im.test(robots.replace(/disallow:\s*\/api\/\s*$/im, '')) && /disallow:\s*\/js/i.test(robots)) bad('robots.txt', 'blocks /js');
if (/googletagmanager|google-analytics/i.test(robots)) bad('robots.txt', 'mentions gtag host');
if (fail) { console.error(fail + ' GA4 failure(s)'); process.exit(1); }
console.log('GA4 tags ok: ' + files.length + ' html files');
