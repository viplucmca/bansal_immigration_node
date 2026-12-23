import { revalidatePath } from 'next/cache';
import { purgeCloudflareUrls } from '@/lib/cache/cloudflarePurge';

/** Public marketing pages: ISR window unless admin triggers on-demand revalidation. */
export const PUBLIC_PAGE_REVALIDATE_SECONDS = 3600;

function purgePublic(paths: string[]) {
  void purgeCloudflareUrls(['/', ...paths]);
}

export function revalidateAfterBlogChange(slug: string, previousSlug?: string | null) {
  revalidatePath('/');
  revalidatePath('/blogs', 'layout');
  revalidatePath(`/blogs/${slug}`);
  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/blogs/${previousSlug}`);
  }
  purgePublic([`/blogs/${slug}`]);
}

export function revalidateAfterBlogDelete(slug: string) {
  revalidateAfterBlogChange(slug);
}

export function revalidateAfterSuccessStoryChange(slug: string, previousSlug?: string | null) {
  revalidatePath('/');
  revalidatePath('/success-stories');
  revalidatePath(`/success-stories/${slug}`);
  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/success-stories/${previousSlug}`);
  }
  purgePublic([`/success-stories/${slug}`, '/success-stories']);
}

export function revalidateAfterSuccessStoryListChange() {
  revalidatePath('/');
  revalidatePath('/success-stories');
  purgePublic(['/success-stories']);
}