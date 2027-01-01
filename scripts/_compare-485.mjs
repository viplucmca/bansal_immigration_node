import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const dir = path.join(os.tmpdir(), 'bic-js-audit-now');
const before = fs.readFileSync(path.join(dir, 'visa485-art.html'), 'utf8');

const html = await (await fetch('http://localhost:3001/migrate-to-australia/temporary-graduate-visa-subclass-485')).text();
const after = html.match(/<article class="v-art">([\s\S]*?)<\/article>/)?.[1] ?? '';
fs.writeFileSync(path.join(dir, 'visa485-art-after.html'), after);

function decode(s) {
  return s
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}
function textOf(s) {
  return decode(s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}
function attrs(s, tag, attr) {
  return [...s.matchAll(new RegExp(`<${tag}[^>]*\\s${attr}="([^"]*)"`, 'g'))].map((m) => decode(m[1]));
}
function tags(s, tag) {
  return [...s.matchAll(new RegExp(`<${tag}(\\s|>)`, 'g'))].length;
}

const checks = {
  beforeLen: before.length,
  afterLen: after.length,
  textEqual: textOf(before) === textOf(after),
  hrefsEqual: JSON.stringify(attrs(before, 'a', 'href')) === JSON.stringify(attrs(after, 'a', 'href')),
  idsEqual: JSON.stringify(attrs(before, 'section', 'id')) === JSON.stringify(attrs(after, 'section', 'id')),
  h2Before: tags(before, 'h2'),
  h2After: tags(after, 'h2'),
  pBefore: tags(before, 'p'),
  pAfter: tags(after, 'p'),
  liBefore: tags(before, 'li'),
  liAfter: tags(after, 'li'),
  tdBefore: tags(before, 'td'),
  tdAfter: tags(after, 'td'),
  detailsBefore: tags(before, 'details'),
  detailsAfter: tags(after, 'details'),
  aBefore: tags(before, 'a'),
  aAfter: tags(after, 'a'),
};

console.log(checks);
if (!checks.textEqual) {
  const a = textOf(before);
  const b = textOf(after);
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  console.log('text mismatch at', i);
  console.log('before:', a.slice(Math.max(0, i - 80), i + 80));
  console.log('after :', b.slice(Math.max(0, i - 80), i + 80));
}
if (!checks.hrefsEqual) {
  const a = attrs(before, 'a', 'href');
  const b = attrs(after, 'a', 'href');
  console.log('href before', a);
  console.log('href after', b);
}

function flightKB(pageHtml) {
  const pushes = [...pageHtml.matchAll(/self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)/g)].map((m) =>
    JSON.parse(`"${m[1]}"`),
  );
  return Math.round((pushes.join('').length / 1024) * 10) / 10;
}
console.log('visa flight KB', flightKB(html));

const home = await (await fetch('http://localhost:3001/')).text();
console.log('home flight KB', flightKB(home));
const tile = home.match(/<span class="hp-tile"[^>]*>[\s\S]*?<\/span>/);
console.log('home tile', tile ? tile[0].slice(0, 400) : 'missing');
const about = await (await fetch('http://localhost:3001/about')).text();
console.log('about status ok', about.includes('Australian Visa Services We Can Help With'));
console.log('about briefcase', about.includes('lucide-briefcase'));
