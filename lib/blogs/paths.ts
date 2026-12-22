/** Build blog listing URLs without `?page=` when unfiltered (enables static /blogs/page/N). */
export function blogsListingHref(
  page: number,
  options?: { category?: string; search?: string }
): string {
  const category = (options?.category || '').trim();
  const search = (options?.search || '').trim();

  if (category || search) {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search) params.set('search', search);
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    return qs ? `/blogs?${qs}` : '/blogs';
  }

  if (page <= 1) return '/blogs';
  return `/blogs/page/${page}`;
}