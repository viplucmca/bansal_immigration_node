import sharp from 'sharp';

/** Matches `--hp-off` in home-preview.css (team card photo wells). */
const CARD_BG = { r: 243, g: 244, b: 246 };
const WHITE_THRESHOLD = 236;

function isBackgroundPixel(r, g, b) {
  return r >= WHITE_THRESHOLD && g >= WHITE_THRESHOLD && b >= WHITE_THRESHOLD;
}

/**
 * Replace studio white connected to image edges with the card off-white.
 * Keeps interior whites (e.g. name badge) when surrounded by subject pixels.
 */
function replaceEdgeWhite(data, width, height, channels) {
  const size = width * height;
  const visited = new Uint8Array(size);
  const queue = [];

  const pushIfBg = (x, y) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    const i = idx * channels;
    if (!isBackgroundPixel(data[i], data[i + 1], data[i + 2])) return;
    visited[idx] = 1;
    queue.push(idx);
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  while (queue.length) {
    const idx = queue.pop();
    const i = idx * channels;
    data[i] = CARD_BG.r;
    data[i + 1] = CARD_BG.g;
    data[i + 2] = CARD_BG.b;

    const x = idx % width;
    const y = (idx - x) / width;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < width - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < height - 1) pushIfBg(x, y + 1);
  }
}

const input = 'public/img/team/celesty-parmar.jpg';
const output = 'public/img/team/celesty-parmar.avif';

const trimmed = await sharp(input).rotate().trim({ threshold: 10 }).toBuffer();
const { data, info } = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
replaceEdgeWhite(data, info.width, info.height, info.channels);

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: info.channels },
})
  .flatten({ background: CARD_BG })
  .resize(1200, 1600, { fit: 'cover', position: 'top' })
  .avif({ quality: 68 })
  .toFile(output);

const meta = await sharp(output).metadata();
console.log(`Wrote ${output} (${meta.width}x${meta.height})`);