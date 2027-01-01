/**
 * Resize existing blog originals to about 1,200px wide and keep them under 150 KB.
 * Filenames stay the same so /media/blog/... URLs keep working.
 *
 *   node scripts/optimize-blog-images.mjs
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const MAX_WIDTH = 1200;
const MAX_BYTES = 150 * 1024;
const JPEG_QUALITIES = [82, 76, 70, 64, 58, 52, 46, 40];
const WEBP_QUALITIES = [80, 72, 64, 56, 48, 40];
const AVIF_QUALITIES = [62, 54, 46, 40, 34];
const WIDTH_STEPS = [1200, 1080, 960, 840];
const ORIGINAL_EXT = /\.(jpe?g|png|gif)$/i;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = process.env.BLOG_UPLOAD_DIR?.trim()
  ? path.resolve(process.env.BLOG_UPLOAD_DIR.trim())
  : path.join(root, 'public', 'img', 'blog');

function formatForExt(ext) {
  if (ext === '.png') return 'png';
  if (ext === '.webp') return 'webp';
  if (ext === '.avif') return 'avif';
  return 'jpeg';
}

async function encode(input, width, format, quality) {
  const pipeline = sharp(input, { failOn: 'none', animated: false })
    .autoOrient()
    .resize({ width, fit: 'inside', withoutEnlargement: true });

  if (format === 'png') {
    return pipeline.png({ compressionLevel: 9, palette: quality < 80, quality }).toBuffer();
  }
  if (format === 'webp') {
    return pipeline.webp({ quality, effort: 5 }).toBuffer();
  }
  if (format === 'avif') {
    return pipeline.avif({ quality, effort: 4 }).toBuffer();
  }
  return pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
}

async function compressToBudget(input, format) {
  const qualities =
    format === 'png'
      ? [100, 80, 60]
      : format === 'webp'
        ? WEBP_QUALITIES
        : format === 'avif'
          ? AVIF_QUALITIES
          : JPEG_QUALITIES;

  let smallest = null;
  for (const width of WIDTH_STEPS) {
    for (const quality of qualities) {
      const buffer = await encode(input, width, format, quality);
      if (!smallest || buffer.length < smallest.length) smallest = buffer;
      if (buffer.length <= MAX_BYTES) return buffer;
    }
  }
  return smallest && smallest.length <= MAX_BYTES ? smallest : null;
}

async function needsOptimization(filePath, size) {
  if (size > MAX_BYTES) return true;
  const meta = await sharp(filePath, { failOn: 'none' }).metadata();
  const swapped = (meta.orientation || 1) >= 5;
  const width = (swapped ? meta.height : meta.width) || 0;
  return width > MAX_WIDTH;
}

async function optimizeFile(filePath) {
  const before = await fs.readFile(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const format = formatForExt(ext);
  const buffer = await compressToBudget(before, format);
  if (!buffer) {
    throw new Error(`Could not get ${path.basename(filePath)} under 150 KB`);
  }
  const tmp = `${filePath}.tmp`;
  await fs.writeFile(tmp, buffer);
  await fs.copyFile(tmp, filePath);
  await fs.rm(tmp);
  const meta = await sharp(buffer).metadata();
  return {
    before: before.length,
    after: buffer.length,
    width: meta.width || 0,
    height: meta.height || 0,
  };
}

const entries = await fs.readdir(blogDir);
const originals = entries.filter((name) => ORIGINAL_EXT.test(name)).sort();
let changed = 0;
let skipped = 0;

for (const name of originals) {
  const filePath = path.join(blogDir, name);
  const stat = await fs.stat(filePath);
  if (!stat.isFile()) continue;
  if (!(await needsOptimization(filePath, stat.size))) {
    skipped += 1;
    continue;
  }
  const result = await optimizeFile(filePath);
  changed += 1;
  const beforeKb = (result.before / 1024).toFixed(1);
  const afterKb = (result.after / 1024).toFixed(1);
  console.log(`${name}: ${beforeKb} KB -> ${afterKb} KB (${result.width}x${result.height})`);
}

console.log(`Optimized ${changed} blog original(s); ${skipped} already within limits.`);
