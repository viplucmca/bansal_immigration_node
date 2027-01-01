import sharp from 'sharp';

/** Visitor copies stay about this wide and compact. */
export const SMALL_WEBP_MAX_WIDTH = 1200;
export const SMALL_WEBP_MAX_BYTES = 150 * 1024;

const WIDTH_STEPS = [1200, 960, 800, 640];
const QUALITY_STEPS = [78, 70, 62, 54, 46];

export function webpSiblingName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, '') + '.webp';
}

export function webpSiblingPath(absolutePath: string): string {
  return absolutePath.replace(/\.[^.]+$/, '') + '.webp';
}

export async function makeSmallWebpBuffer(input: Buffer): Promise<Buffer> {
  let smallest: Buffer | null = null;

  for (const width of WIDTH_STEPS) {
    for (const quality of QUALITY_STEPS) {
      const buffer = await sharp(input, { failOn: 'none', animated: false })
        .autoOrient()
        .resize({
          width,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 5 })
        .toBuffer();
      if (!smallest || buffer.length < smallest.length) smallest = buffer;
      if (buffer.length <= SMALL_WEBP_MAX_BYTES) return buffer;
    }
  }

  if (!smallest) {
    throw new Error('The WebP copy could not be created. Try another image.');
  }
  return smallest;
}
