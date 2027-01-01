import { plainText, type Block, type ContentPageData, type ContentSection } from '@/lib/content';
import { SERVICE_GUIDES } from '@/lib/blogs/serviceGuides';
import { escapeHtml, richTextHtml } from '@/lib/content/richTextHtml';

const ARROW_ICON =
  '<span class="i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></span>';

function renderBlockHtml(block: Block, sectionKind: string): string {
  switch (block.t) {
    case 'h3':
      return `<h3 class="s-sub">${richTextHtml(block.x || '')}</h3>`;
    case 'p':
      return `<p>${richTextHtml(block.x || '')}</p>`;
    case 'note':
      return `<p class="c-note">${richTextHtml(block.x || '')}</p>`;
    case 'quote':
      return `<p class="c-info">${richTextHtml(block.x || '')}</p>`;
    case 'ul': {
      const isMistakes = sectionKind === 'mistakes';
      const cls = isMistakes
        ? 'c-check c-2 c-x'
        : block.label === 'ticks-c2'
          ? 'c-check c-2'
          : block.label === 'ticks-card' || block.label === 'ticks'
            ? 'c-check'
            : 'c-dots';
      const items = (block.items || [])
        .map((item) => `<li>${richTextHtml(item.x)}</li>`)
        .join('');
      return `<ul class="${cls}">${items}</ul>`;
    }
    case 'ol': {
      const cls = block.label === 'road-one' ? 'c-steps' : 'c-road';
      const items = (block.items || [])
        .map((item) => `<li><p>${richTextHtml(item.x)}</p></li>`)
        .join('');
      return `<ol class="${cls}">${items}</ol>`;
    }
    case 'table': {
      const head =
        block.head && block.head.length > 0
          ? `<thead><tr>${block.head.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
          : '';
      const rows = (block.rows || [])
        .map((row) => {
          const cells = row
            .map((cell, cIdx) => {
              const dataL =
                cIdx > 0 && block.head?.[cIdx] ? ` data-l="${escapeHtml(block.head[cIdx])}"` : '';
              const inner = cIdx === 0 ? `<b>${richTextHtml(cell)}</b>` : richTextHtml(cell);
              return `<td${dataL}>${inner}</td>`;
            })
            .join('');
          return `<tr>${cells}</tr>`;
        })
        .join('');
      return `<div class="c-table"><table>${head}<tbody>${rows}</tbody></table></div>`;
    }
    case 'buttons': {
      const buttons = (block.items || [])
        .map((item, idx) => {
          const href = escapeHtml(item.href || '/book-an-appointment');
          const cls = idx === 0 ? 'btn btn-primary' : 'btn btn-gold';
          return `<a href="${href}" class="${cls}">${escapeHtml(item.label || item.x || '')}</a>`;
        })
        .join('');
      return `<div class="v-btns" style="margin-top:20px">${buttons}</div>`;
    }
    case 'cards': {
      const items = block.cards || block.items || [];
      if (items.length === 0) return '';
      const cards = items
        .map((item) => {
          const title = 'title' in item ? item.title : item.label || item.x || '';
          const desc = 'desc' in item ? item.desc : '';
          const best = 'best' in item ? item.best : '';
          const href = 'href' in item ? item.href : undefined;
          const cta = 'cta' in item ? item.cta : '';
          const heading = href
            ? `<a href="${escapeHtml(href)}">${escapeHtml(title)}</a>`
            : richTextHtml(title);
          let body = '';
          if (best) body += `<strong>${escapeHtml(best)}</strong> `;
          if (desc) body += richTextHtml(desc);
          if (!desc && 'x' in item && item.x) body += richTextHtml(item.x);
          if (href && cta) body += ` <a href="${escapeHtml(href)}">${escapeHtml(cta)}</a>`;
          return `<div><h3>${heading}</h3><p>${body}</p></div>`;
        })
        .join('');
      return `<div class="c-rows">${cards}</div>`;
    }
    case 'whyprocess': {
      let html = '';
      if (block.why && block.why.length > 0) {
        if (block.whyTitle) html += `<h3 class="s-sub">${escapeHtml(block.whyTitle)}</h3>`;
        html += `<ul class="c-check c-2">${block.why
          .map(
            (w) =>
              `<li><strong>${richTextHtml(w.title)}</strong> ${richTextHtml(w.desc)}</li>`,
          )
          .join('')}</ul>`;
      }
      if (block.steps && block.steps.length > 0) {
        if (block.stepsTitle) html += `<h3 class="s-sub">${escapeHtml(block.stepsTitle)}</h3>`;
        html += `<ol class="c-steps">${block.steps
          .map(
            (s) =>
              `<li><h3>${richTextHtml(s.title)}</h3><p>${richTextHtml(s.desc)}</p></li>`,
          )
          .join('')}</ol>`;
      }
      return html ? `<div>${html}</div>` : '';
    }
    default:
      return '';
  }
}

function renderRelatedHtml(section: ContentSection): string {
  let html = `<section class="s s-rel" id="${escapeHtml(section.id)}"><h3 class="s-sub">${escapeHtml(section.h2)}</h3>`;
  for (const block of section.blocks) {
    if (block.t === 'p') {
      html += `<p>${richTextHtml(block.x || '')}</p>`;
      continue;
    }
    if (block.t === 'h3') {
      html += `<h3 class="s-sub">${richTextHtml(block.x || '')}</h3>`;
      continue;
    }
    if (block.t === 'ul' || block.t === 'cards') {
      html += '<ul class="c-rel">';
      for (const card of block.cards || []) {
        html += `<li><a href="${escapeHtml(card.href)}">${escapeHtml(card.title)}${ARROW_ICON}</a></li>`;
      }
      for (const item of block.items || []) {
        const match = item.x?.match(/^\[([^\]]+)\]\(([^)]+)\)(?:\s+(.*))?$/);
        const href = item.href || match?.[2];
        const label = item.label || match?.[1] || item.x;
        const extra = match?.[3]?.trim();
        if (!href) {
          if (item.x) html += `<li>${richTextHtml(item.x)}</li>`;
          continue;
        }
        const text = extra ? `${label} ${extra}` : label || '';
        html += `<li><a href="${escapeHtml(href)}">${escapeHtml(text)}${ARROW_ICON}</a></li>`;
      }
      html += '</ul>';
    }
  }
  html += '</section>';
  return html;
}

export function renderMigrateV3ArticleHtml(c: ContentPageData): string {
  const contentSections = c.sections.filter(
    (s) => s.kind !== 'keyfacts' && s.kind !== 'related' && s.kind !== 'form',
  );
  const guides = SERVICE_GUIDES[c.path] ?? [];
  const relatedSection = c.sections.find((s) => s.kind === 'related');
  const faqNum = String(contentSections.length + 1).padStart(2, '0');

  let html = '';
  contentSections.forEach((section, idx) => {
    html += `<section class="s" id="${escapeHtml(section.id)}"><header class="s-h"><span class="s-n">${String(idx + 1).padStart(2, '0')}</span><h2>${escapeHtml(section.h2)}</h2></header>`;
    html += section.blocks.map((block) => renderBlockHtml(block, section.kind)).join('');
    html += '</section>';
  });

  if (c.faqs.length > 0) {
    html += `<section class="s" id="faqs"><header class="s-h"><span class="s-n">${faqNum}</span><h2>Frequently Asked Questions</h2></header><div class="c-faq">`;
    for (const faq of c.faqs) {
      html += `<details><summary>${escapeHtml(plainText(faq.q))}</summary><div class="c-faq-body">`;
      html += faq.a
        .split('\n')
        .map((line) => `<p>${richTextHtml(line.startsWith('- ') ? line.slice(2) : line)}</p>`)
        .join('');
      html += '</div></details>';
    }
    html += '</div></section>';
  }

  if (guides.length > 0) {
    html += '<section class="s s-rel" id="related-guides"><h3 class="s-sub">Related guides</h3><ul class="c-rel">';
    for (const guide of guides) {
      html += `<li><a href="/blogs/${escapeHtml(guide.slug)}">${escapeHtml(guide.title)}${ARROW_ICON}</a></li>`;
    }
    html += '</ul></section>';
  }

  if (relatedSection) html += renderRelatedHtml(relatedSection);
  return html;
}
