/**
 * Write a small WebP visitor copy next to each uploaded/original image.
 *
 *   node scripts/make-small-webp.mjs
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const MAX_WIDTH = 1200;
const MAX_BYTES = 150 * 1024;
const WIDTH_STEPS = [1200, 960, 800, 640];
const QUALITY_STEPS = [78, 70, 62, 54, 46];
const ORIGINAL_EXT = /\.(jpe?g|png|gif)$/i;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirs = [
  process.env.BLOG_UPLOAD_DIR?.trim()
    ? path.resolve(process.env.BLOG_UPLOAD_DIR.trim())
    : path.join(root, 'public', 'img', 'blog'),
  path.join(root, 'public', 'img', 'success-stories'),
  path.join(root, 'public', 'storage', 'success-stories'),
];

async function makeSmallWebp(input) {
  let smallest = null;
  for (const width of WIDTH_STEPS) {
    for (const quality of QUALITY_STEPS) {
      const buffer = await sharp(input, { failOn: 'none', animated: false })
        .autoOrient()
        .resize({ width: Math.min(width, MAX_WIDTH), fit: 'inside', withoutEnlargement: true })
        .webp({ quality, effort: 5 })
        .toBuffer();
      if (!smallest || buffer.length < smallest.length) smallest = buffer;
      if (buffer.length <= MAX_BYTES) return buffer;
    }
  }
  return smallest;
}

async function convertDir(dir) {
  let entries = [];
  try {
    entries = await fs.readdir(dir);
  } catch {
    return { wrote: 0, skipped: 0 };
  }

  let wrote = 0;
  for (const name of entries.filter((entry) => ORIGINAL_EXT.test(entry)).sort()) {
    const source = path.join(dir, name);
    const stat = await fs.stat(source);
    if (!stat.isFile()) continue;
    const input = await fs.readFile(source);
    const webp = await makeSmallWebp(input);
    const dest = source.replace(/\.[^.]+$/, '.webp');
    await fs.writeFile(dest, webp);
    const meta = await sharp(webp).metadata();
    wrote += 1;
    console.log(
      `${path.relative(root, dest)}: ${(webp.length / 1024).toFixed(1)} KB (${meta.width}x${meta.height})`
    );
  }
  return { wrote };
}

let total = 0;
for (const dir of dirs) {
  const result = await convertDir(dir);
  total += result.wrote;
}
console.log(`Wrote ${total} small WebP cop${total === 1 ? 'y' : 'ies'}.`);
