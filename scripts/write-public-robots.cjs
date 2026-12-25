/** Regenerate public/robots.txt from lib/site/robotsTxt.ts before every production build. */
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '../lib/site/robotsTxt.ts');
const dest = path.join(__dirname, '../public/robots.txt');
const text = fs.readFileSync(src, 'utf8');
const match = text.match(/export const ROBOTS_TXT_PRODUCTION = `([\s\S]*?)`;/);
if (!match) {
  console.error('Could not parse ROBOTS_TXT_PRODUCTION from', src);
  process.exit(1);
}
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, match[1], 'utf8');
if (!fs.readFileSync(dest, 'utf8').includes('GPTBot')) {
  console.error('public/robots.txt missing GPTBot after write');
  process.exit(1);
}
console.log('Wrote public/robots.txt', fs.statSync(dest).size, 'bytes');