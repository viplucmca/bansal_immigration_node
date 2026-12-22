import { revalidatePath } from 'next/cache';

/** Public marketing pages: ISR window unless admin triggers on-demand revalidation. */
export const PUBLIC_PAGE_REVALIDATE_SECONDS = 3600;

export function revalidateAfterBlogChange(slug: string, previousSlug?: string | null) {
  revalidatePath('/');
  revalidatePath('/blogs', 'layout');
  revalidatePath(`/blogs/${slug}`);
  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/blogs/${previousSlug}`);
  }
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
}

export function revalidateAfterSuccessStoryListChange() {
  revalidatePath('/');
  revalidatePath('/success-stories');
}