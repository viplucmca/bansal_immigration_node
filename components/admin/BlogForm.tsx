'use client';

import { useMemo, useState } from 'react';
import { buttonClass, fieldClass, labelClass, secondaryButtonClass } from '@/components/admin/ui';
import { deleteBlog, saveBlog, createBlogPreviewLinks } from '@/app/admin/(panel)/blogs/actions';
import { BlogBodyEditor } from '@/components/admin/BlogBodyEditor';
import { BRAND, MAX_TITLE, MIN_DESCRIPTION } from '@/lib/seo/pageMeta';

export type BlogFormValues = {
  id?: number;
  title?: string | null;
  slug?: string | null;
  short_description?: string | null;
  description?: string | null;
  image?: string | null;
  image_alt?: string | null;
  pdf_doc?: string | null;
  youtube_url?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  author?: string | null;
  status?: number | boolean | null;
  featured?: number | boolean | null;
};

function on(value: unknown) {
  return value === true || value === 1 || value === '1';
}

const BRAND_SUFFIX = ` | ${BRAND}`;

function metaTitleLength(input: string): number {
  const core = input.trim();
  if (!core) return 0;
  return `${core}${BRAND_SUFFIX}`.length;
}

function counterClass(ok: boolean) {
  return ok ? 'text-slate-500' : 'text-red-600 font-semibold';
}

export function BlogForm({ blog }: { blog?: BlogFormValues }) {
  const [metaTitle, setMetaTitle] = useState(blog?.meta_title || '');
  const [metaDescription, setMetaDescription] = useState(blog?.meta_description || '');
  const [previewBusy, setPreviewBusy] = useState(false);

  const titleLen = useMemo(() => metaTitleLength(metaTitle), [metaTitle]);
  const titleOk = titleLen === 0 || titleLen <= MAX_TITLE;
  const descLen = metaDescription.trim().length;
  const META_DESC_MAX = 160;
  const descOk = descLen === 0 || (descLen >= MIN_DESCRIPTION && descLen <= META_DESC_MAX);

  async function openPreview(kind: 'article' | 'card' | 'both') {
    if (!blog?.id) {
      window.alert('Save the post once (you can leave it unpublished), then use Preview.');
      return;
    }
    setPreviewBusy(true);
    try {
      const links = await createBlogPreviewLinks(blog.id);
      if (!links) {
        window.alert('Preview is not available. Check ADMIN_SESSION_SECRET is set.');
        return;
      }
      if (kind === 'article' || kind === 'both') {
        window.open(links.article, '_blank', 'noopener,noreferrer');
      }
      if (kind === 'card' || kind === 'both') {
        window.open(links.card, '_blank', 'noopener,noreferrer');
      }
    } finally {
      setPreviewBusy(false);
    }
  }

  return (
    <form action={saveBlog} encType="multipart/form-data" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      {blog?.id ? <input type="hidden" name="id" value={blog.id} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Title
          <input name="title" required defaultValue={blog?.title || ''} className={fieldClass} />
        </label>
        <label className={labelClass}>
          Slug
          <input name="slug" defaultValue={blog?.slug || ''} placeholder="Leave blank to generate" className={fieldClass} />
          <span className="mt-1 block text-xs text-slate-500">
            New pages: keep it to 3 to 6 words. Do not shorten the slug of a published page.
          </span>
        </label>
      </div>
      <label className={labelClass}>
        Summary
        <textarea name="short_description" required rows={3} defaultValue={blog?.short_description || ''} className={fieldClass} />
      </label>
      <label className={labelClass}>
        Body
        <span className="mt-1 block">
          <BlogBodyEditor name="description" defaultValue={blog?.description} required />
        </span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Author
          <input name="author" defaultValue={blog?.author || ''} className={fieldClass} />
        </label>
        <label className={labelClass}>
          YouTube URL
          <input name="youtube_url" defaultValue={blog?.youtube_url || ''} className={fieldClass} />
        </label>
        <label className={labelClass}>
          Image
          <input name="image" type="file" accept="image/*" className={fieldClass} />
          <span className="mt-1 block text-xs text-slate-500">
            Uploads are resized to about 1,200 pixels wide, kept under 150 KB, and saved with a small WebP copy for visitors.
          </span>
          {blog?.image ? <span className="mt-1 block text-xs text-slate-500">Current: {blog.image}</span> : null}
        </label>
        <label className={labelClass}>
          Image alt text
          <input name="image_alt" defaultValue={blog?.image_alt || ''} className={fieldClass} />
        </label>
        <label className={labelClass}>
          PDF
          <input name="pdf" type="file" accept="application/pdf" className={fieldClass} />
          {blog?.pdf_doc ? <span className="mt-1 block text-xs text-slate-500">Current: {blog.pdf_doc}</span> : null}
        </label>
        <label className={labelClass}>
          Meta title
          <input
            name="meta_title"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className={fieldClass}
          />
          <span className={`mt-1 block text-xs ${counterClass(titleOk)}`}>
            {titleLen > 0
              ? `${titleLen} characters with “${BRAND_SUFFIX}” (aim for ≤ ${MAX_TITLE})`
              : `Counts “${BRAND_SUFFIX}” when saved (aim for ≤ ${MAX_TITLE})`}
          </span>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Meta description
          <textarea
            name="meta_description"
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            className={fieldClass}
          />
          <span className={`mt-1 block text-xs ${counterClass(descOk)}`}>
            {descLen > 0
              ? `${descLen} characters (aim for ${MIN_DESCRIPTION}–${META_DESC_MAX})`
              : `Aim for ${MIN_DESCRIPTION}–${META_DESC_MAX} characters`}
          </span>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Meta keywords
          <input name="meta_keywords" defaultValue={blog?.meta_keywords || ''} className={fieldClass} />
        </label>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="status" value="1" defaultChecked={on(blog?.status)} />
          Published
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="featured" value="1" defaultChecked={on(blog?.featured)} />
          Featured
        </label>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className={buttonClass} type="submit">
          Save post
        </button>
        <button
          type="button"
          className={secondaryButtonClass}
          disabled={previewBusy}
          onClick={() => openPreview('article')}
        >
          Preview article
        </button>
        <button
          type="button"
          className={secondaryButtonClass}
          disabled={previewBusy}
          onClick={() => openPreview('card')}
        >
          Preview card
        </button>
        <button
          type="button"
          className={secondaryButtonClass}
          disabled={previewBusy}
          onClick={() => openPreview('both')}
        >
          Preview both
        </button>
      </div>
      {!blog?.id ? (
        <p className="text-xs text-slate-500">Save once to enable preview (published or draft).</p>
      ) : null}
    </form>
  );
}

export function DeleteBlogForm({ id }: { id: number }) {
  return (
    <form action={deleteBlog} className="mt-4 rounded-2xl border border-red-200 bg-white p-5">
      <input type="hidden" name="id" value={id} />
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" name="confirm" value="yes" />
        Delete this post
      </label>
      <button className={`${secondaryButtonClass} mt-3 border-red-300 text-red-700`} type="submit">
        Delete
      </button>
    </form>
  );
}