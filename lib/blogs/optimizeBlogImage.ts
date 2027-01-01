import sharp from 'sharp';

/** Blog originals are public and used for sharing, so keep them web-sized. */
export const BLOG_IMAGE_MAX_WIDTH = 1200;
export const BLOG_IMAGE_MAX_BYTES = 150 * 1024;

const JPEG_QUALITIES = [82, 76, 70, 64, 58, 52, 46, 40];
const WEBP_QUALITIES = [80, 72, 64, 56, 48, 40];
const AVIF_QUALITIES = [62, 54, 46, 40, 34];
const WIDTH_STEPS = [1200, 1080, 960, 840];

export type BlogImageExt = 'jpg' | 'png' | 'webp' | 'avif' | 'gif';

export type OptimizedBlogImage = {
  buffer: Buffer;
  ext: BlogImageExt;
  width: number;
  height: number;
};

type OutputFormat = 'jpeg' | 'png' | 'webp' | 'avif';

function normalizeExt(ext: string): BlogImageExt {
  const value = ext.replace(/^\./, '').toLowerCase();
  if (value === 'jpeg' || value === 'jpg') return 'jpg';
  if (value === 'png' || value === 'webp' || value === 'avif' || value === 'gif') return value;
  return 'jpg';
}

function formatForExt(ext: BlogImageExt): OutputFormat {
  if (ext === 'png') return 'png';
  if (ext === 'webp') return 'webp';
  if (ext === 'avif') return 'avif';
  return 'jpeg';
}

function extForFormat(format: OutputFormat): BlogImageExt {
  if (format === 'jpeg') return 'jpg';
  return format;
}

async function encode(
  input: Buffer,
  width: number,
  format: OutputFormat,
  quality: number
): Promise<Buffer> {
  const pipeline = sharp(input, { failOn: 'none', animated: false })
    .autoOrient()
    .resize({
      width,
      fit: 'inside',
      withoutEnlargement: true,
    });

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

async function compressToBudget(
  input: Buffer,
  format: OutputFormat
): Promise<Buffer | null> {
  const qualities =
    format === 'png'
      ? [100, 80, 60]
      : format === 'webp'
        ? WEBP_QUALITIES
        : format === 'avif'
          ? AVIF_QUALITIES
          : JPEG_QUALITIES;

  let smallest: Buffer | null = null;
  for (const width of WIDTH_STEPS) {
    for (const quality of qualities) {
      const buffer = await encode(input, width, format, quality);
      if (!smallest || buffer.length < smallest.length) smallest = buffer;
      if (buffer.length <= BLOG_IMAGE_MAX_BYTES) return buffer;
    }
  }
  return smallest && smallest.length <= BLOG_IMAGE_MAX_BYTES ? smallest : null;
}

/**
 * Resize a blog image to about 1,200px wide and keep it under 150 KB.
 * Existing files keep their format so public URLs stay the same.
 */
export async function optimizeBlogImageBuffer(
  input: Buffer,
  sourceExt: string,
  options?: { allowFormatChange?: boolean }
): Promise<OptimizedBlogImage> {
  const source = normalizeExt(sourceExt);
  const preferred = formatForExt(source);
  let format = preferred;
  let buffer = await compressToBudget(input, format);

  if (!buffer && options?.allowFormatChange && format !== 'jpeg') {
    format = 'jpeg';
    buffer = await compressToBudget(input, format);
  }

  if (!buffer) {
    throw new Error('The image could not be reduced below 150 KB. Try a simpler photo.');
  }

  const meta = await sharp(buffer).metadata();
  return {
    buffer,
    ext: extForFormat(format),
    width: meta.width || 0,
    height: meta.height || 0,
  };
}

export async function blogImageNeedsOptimization(
  input: Buffer,
  byteLength = input.length
): Promise<boolean> {
  if (byteLength > BLOG_IMAGE_MAX_BYTES) return true;
  const meta = await sharp(input, { failOn: 'none' }).metadata();
  const swapped = (meta.orientation || 1) >= 5;
  const width = (swapped ? meta.height : meta.width) || 0;
  return width > BLOG_IMAGE_MAX_WIDTH;
}
