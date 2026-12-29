import sharp from 'sharp';

/** Matches `--hp-off` in home-preview.css (team card photo wells). */
const CARD_BG = { r: 243, g: 244, b: 246 };
const WHITE_THRESHOLD = 236;

/** Match celesty-parmar.avif framing in 4:3 card wells. */
const CANVAS_W = 940;
/** Scale up subject so shoulders fill the card width like other agents. */
const SUBJECT_MAX_W = 920;
const SUBJECT_MAX_H = 1000;
const TOP_PAD = 28;
const BOTTOM_PAD = 20;

function isBackgroundPixel(r, g, b) {
  return r >= WHITE_THRESHOLD && g >= WHITE_THRESHOLD && b >= WHITE_THRESHOLD;
}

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

async function composeCardImage(subjectRaw, info) {
  const subjectBuf = await sharp(subjectRaw, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  })
    .flatten({ background: CARD_BG })
    .resize(SUBJECT_MAX_W, SUBJECT_MAX_H, { fit: 'inside' })
    .png()
    .toBuffer();

  const subjectMeta = await sharp(subjectBuf).metadata();
  const left = Math.round((CANVAS_W - subjectMeta.width) / 2);
  const canvasH = TOP_PAD + subjectMeta.height + BOTTOM_PAD;

  return sharp({
    create: {
      width: CANVAS_W,
      height: canvasH,
      channels: 3,
      background: CARD_BG,
    },
  }).composite([{ input: subjectBuf, left, top: TOP_PAD }]);
}

const input = 'public/img/team/shubam-kumar.jpg';
const avifOut = 'public/img/team/shubam-kumar.avif';
const jpgOut = 'public/img/team/shubam-kumar-card.jpg';
const ogOut = 'public/img/og/team-shubam-kumar-1200x630.jpg';

const trimmed = await sharp(input).rotate().trim({ threshold: 10 }).toBuffer();
const { data, info } = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
replaceEdgeWhite(data, info.width, info.height, info.channels);

const composed = await composeCardImage(data, info);

await composed.clone().avif({ quality: 68 }).toFile(avifOut);
await composed.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(jpgOut);

const meta = await sharp(jpgOut).metadata();
console.log(`Wrote ${avifOut} and ${jpgOut} (${meta.width}x${meta.height})`);

await sharp(jpgOut)
  .resize(1200, 630, { fit: 'cover', position: 'top' })
  .jpeg({ quality: 85 })
  .toFile(ogOut);

console.log(`Wrote ${ogOut}`);