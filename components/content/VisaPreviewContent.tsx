import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, AlertTriangle, ShieldCheck, X, Phone, FileText } from 'lucide-react';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/common/Breadcrumbs';
import UnifiedContactForm from '@/components/forms/UnifiedContactForm';
import RichText from '@/components/content/RichText';
import type { Block, ContentPageData, ContentSection } from '@/lib/content';
import { PreviewFaqs } from '@/components/content/PreviewFaqs';
import './visa-preview.css';
import './visa-189-hk-page.css';
import './visa-190-page.css';
import './visa-491-page.css';
import './visa-191-page.css';
import './visa-191-hk-page.css';
import './visa-887-page.css';
import './how-points-page.css';
import './points-english-page.css';
import './regional-points-page.css';
import './victoria-nomination-page.css';
import './nsw-nomination-page.css';
import './queensland-nomination-page.css';
import './wa-nomination-page.css';
import './tasmania-nomination-page.css';
import './act-nomination-page.css';
import './nt-nomination-page.css';
import './niv-858-page.css';
import './teachers-assessment-page.css';
import './doctors-assessment-page.css';
import './social-workers-assessment-page.css';
import './acs-assessment-page.css';
import './vetassess-assessment-page.css';
import './ea-assessment-page.css';
import './accountant-assessment-page.css';
import './nursing-assessment-page.css';
import './tra-assessment-page.css';
import './trades-assessment-page.css';
import './jrp-assessment-page.css';
import './sa-guide-page.css';
import './sa-requirements-page.css';
import './sa-timeline-page.css';
import './sid-482-core-page.css';
import './sid-482-specialist-page.css';
import './ens-186-trt-page.css';
import './ens-186-la-page.css';
import './sr-494-page.css';
import './dama-page.css';
import './dama-sa-page.css';
import './dama-vic-page.css';
import './gtes-page.css';
import './ta-408-page.css';
import './short-stay-400-page.css';
import './training-407-page.css';
import './twir-403-page.css';
import './palm-403-page.css';
import './sbs-page.css';
import './nomination-process-page.css';
import './application-process-guide-page.css';
import './partner-visa-overview-page.css';
import './partner-subclasses-page.css';
import './parent-subclasses-page.css';
import './contributory-cost-page.css';
import './family-other-page.css';
import './hub-pages.css';
import './student-500-page.css';

const PAGE_VARIANT_CLASS: Record<string, string> = {
  '/migrate-to-australia/skilled-independent-189-hong-kong': 'visa-preview--189-hk',
  '/migrate-to-australia/skilled-nominated-visa-subclass-190': 'visa-preview--190',
  '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491': 'visa-preview--491',
  '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191': 'visa-preview--191',
  '/migrate-to-australia/permanent-residence-191-hong-kong': 'visa-preview--191-hk',
  '/migrate-to-australia/skilled-regional-visa-subclass-887': 'visa-preview--887',
  '/skilled-migration/how-points-are-calculated': 'visa-preview--how-points',
  '/migrate-to-australia/points-for-english-score': 'visa-preview--points-english',
  '/migrate-to-australia/how-to-claim-regional-points': 'visa-preview--regional-points',
  '/migrate-to-australia/victoria-state-nomination': 'visa-preview--victoria',
  '/migrate-to-australia/nsw-state-nomination': 'visa-preview--nsw',
  '/migrate-to-australia/queensland-state-nomination': 'visa-preview--queensland',
  '/migrate-to-australia/western-australia-state-nomination': 'visa-preview--wa',
  '/migrate-to-australia/tasmania-state-nomination': 'visa-preview--tasmania',
  '/migrate-to-australia/act-state-nomination': 'visa-preview--act',
  '/migrate-to-australia/northern-territory-state-nomination': 'visa-preview--nt',
  '/migrate-to-australia/national-innovation-visa-858': 'visa-preview--niv858',
  '/skill-assessment/skills-assessment-for-teachers': 'visa-preview--teachers',
  '/skill-assessment/skills-assessment-for-doctors': 'visa-preview--doctors',
  '/skill-assessment/skills-assessment-for-social-workers': 'visa-preview--social-workers',
  '/skill-assessment/acs-skill-assessment': 'visa-preview--acs',
  '/skill-assessment/vetassess-skill-assessment': 'visa-preview--vetassess',
  '/skill-assessment/ea-skill-assessment': 'visa-preview--ea',
  '/skill-assessment/accountant-skill-assessment': 'visa-preview--accountant',
  '/skill-assessment/nursing-aphara-registration-and-anmac-skill-assessment': 'visa-preview--nursing',
  '/skill-assessment/trades-recognition-australia': 'visa-preview--tra',
  '/skill-assessment/skills-assessment-for-trades': 'visa-preview--trades',
  '/skill-assessment/job-ready-program': 'visa-preview--jrp',
  '/skill-assessment/guide': 'visa-preview--sa-guide',
  '/skill-assessment/requirements': 'visa-preview--sa-req',
  '/skill-assessment/timeline': 'visa-preview--sa-timeline',
  '/employer-sponsored/sid-482-core-skills': 'visa-preview--sid482-core',
  '/employer-sponsored/sid-482-specialist-skills': 'visa-preview--sid482-spec',
  '/employer-sponsored/ens-186-trt': 'visa-preview--ens186-trt',
  '/employer-sponsored/ens-186-labour-agreement': 'visa-preview--ens186-la',
  '/employer-sponsored/skilled-regional-494': 'visa-preview--sr494',
  '/employer-sponsored/dama': 'visa-preview--dama',
  '/employer-sponsored/dama-south-australia': 'visa-preview--dama-sa',
  '/employer-sponsored/dama-victoria': 'visa-preview--dama-vic',
  '/employer-sponsored/gtes': 'visa-preview--gtes',
  '/employer-sponsored/temporary-activity-408': 'visa-preview--ta408',
  '/employer-sponsored/short-stay-400': 'visa-preview--ss400',
  '/employer-sponsored/training-visa-407': 'visa-preview--tr407',
  '/employer-sponsored/temporary-work-international-relations-403': 'visa-preview--twir403',
  '/employer-sponsored/palm-scheme-403': 'visa-preview--palm403',
  '/employer-sponsored/standard-business-sponsorship': 'visa-preview--sbs',
  '/employer-sponsored/nomination-process': 'visa-preview--nomproc',
  '/employer-sponsored/application-process-guide': 'visa-preview--appguide',
  '/family-visa/partner-visa': 'visa-preview--partner-hub',
  '/family-visa/partner-provisional-visa-subclass-820': 'visa-preview--partner-sub',
  '/family-visa/partner-permanent-visa-subclass-801': 'visa-preview--partner-sub',
  '/family-visa/partner-provisional-visa-subclass-309': 'visa-preview--partner-sub',
  '/family-visa/partner-permanent-visa-subclass-100': 'visa-preview--partner-sub',
  '/family-visa/prospective-marriage-visa-subclass-300': 'visa-preview--partner-sub',
  '/family-visa/contributory-parent-visa-subclass-143': 'visa-preview--parent-sub',
  '/family-visa/parent-visa-subclass-103': 'visa-preview--parent-sub',
  '/family-visa/contributory-aged-parent-visa-subclass-864': 'visa-preview--parent-sub',
  '/family-visa/aged-parent-visa-subclass-804': 'visa-preview--parent-sub',
  '/family-visa/sponsored-parent-temporary-visa-subclass-870': 'visa-preview--parent-sub',
  '/family-visa/contributory-parent-temporary-visa-subclass-173': 'visa-preview--parent-sub',
  '/family-visa/contributory-aged-parent-temporary-visa-subclass-884': 'visa-preview--parent-sub',
  '/family-visa/cost-for-contributory-visas': 'visa-preview--contrib-cost',
  '/family-visa/child-visa-subclass-101': 'visa-preview--family-rel',
  '/family-visa/child-visa-subclass-802': 'visa-preview--family-rel',
  '/family-visa/dependent-child-visa': 'visa-preview--family-rel',
  '/family-visa/adoption-visa': 'visa-preview--family-rel',
  '/family-visa/carer-visa-offshore-subclass-116': 'visa-preview--family-rel',
  '/family-visa/remaining-relative-visa-subclass-115': 'visa-preview--family-rel',
  '/family-visa/aged-dependent-114': 'visa-preview--family-rel',
  '/family-visa/orphan-relative-visa-837': 'visa-preview--family-rel',
  '/family-visa/new-zealand-citizen-family-relationship-visa-subclass-461': 'visa-preview--parent-sub',
  '/study-australia': 'visa-preview--hub',
  '/study-australia/admission-in-australia': 'visa-preview--hub',
  '/study-australia/new-coe': 'visa-preview--hub',
  '/study-australia/course-change-in-australia': 'visa-preview--hub',
  '/study-australia/what-is-recognized-prior-learning-rpl-australia': 'visa-preview--hub',
  '/study-australia/professional-year-program': 'visa-preview--hub',
  '/study-australia/request-to-defer-your-studies': 'visa-preview--hub',
  '/family-visa': 'visa-preview--hub',
  '/skill-assessment': 'visa-preview--hub',
  '/employer-sponsored': 'visa-preview--hub',
  '/migrate-to-australia': 'visa-preview--hub',
  '/study-australia/student-visa-subclass-500': 'visa-preview--sv500',
  '/study-australia/student-visa-extension': 'visa-preview--parent-sub',
  '/study-australia/student-dependent-visa-500': 'visa-preview--parent-sub',
  '/study-australia/student-guardian-visa-590': 'visa-preview--parent-sub',
  '/visitor-visa': 'visa-preview--hub',
  '/visitor-visa/visitor-visa-600': 'visa-preview--parent-sub',
  '/visitor-visa/visitor-600-business-visitor': 'visa-preview--hub',
  '/visitor-visa/visitor-600-frequent-traveller': 'visa-preview--hub',
  '/visitor-visa/evisitor-651': 'visa-preview--hub',
  '/visitor-visa/electronic-travel-authority-601': 'visa-preview--hub',
  '/visitor-visa/sponsored-family': 'visa-preview--parent-sub',
  '/visitor-visa/work-holiday-417': 'visa-preview--parent-sub',
  '/visitor-visa/work-holiday-462': 'visa-preview--parent-sub',
  '/visitor-visa/onshore-visitor-visa-extension': 'visa-preview--parent-sub',
  '/visitor-visa/offshore-extension': 'visa-preview--hub',
  '/business-visa': 'visa-preview--hub',
  '/business-visa/business-innovation-and-investment-provisional-visa-subclass-188': 'visa-preview--hub',
  '/business-visa/business-innovation-and-investment-permanent-visa-subclass-888': 'visa-preview--hub',
  '/business-visa/business-talent-permanent-visa-subclass-132': 'visa-preview--hub',
  '/appeals': 'visa-preview--hub',
  '/appeals/visa-refusal': 'visa-preview--hub',
  '/appeals/visa-cancellation': 'visa-preview--hub',
  '/appeals/notice-of-intention-to-consider-cancellation': 'visa-preview--hub',
  '/appeals/review-process': 'visa-preview--hub',
  '/appeals/art-appeals': 'visa-preview--hub',
  '/appeals/federal-court-appeals': 'visa-preview--hub',
  '/appeals/ministerial-intervention': 'visa-preview--hub',
  '/appeals/waiver-request': 'visa-preview--hub',
  '/appeals/applying-for-work-rights': 'visa-preview--hub',
  '/appeals/applying-for-study-rights': 'visa-preview--hub',
  '/citizenship': 'visa-preview--hub',
  '/bridging-return-visas': 'visa-preview--hub',
  '/bridging-return-visas/bridging-visa-a-010': 'visa-preview--hub',
  '/bridging-return-visas/bridging-visa-b-020': 'visa-preview--hub',
  '/bridging-return-visas/bridging-visa-c-030': 'visa-preview--hub',
  '/bridging-return-visas/bridging-visa-e-050-051': 'visa-preview--hub',
  '/bridging-return-visas/resident-return-visa-155-157': 'visa-preview--hub',
  '/citizenship/citizenship-by-conferral': 'visa-preview--hub',
  '/citizenship/new-zealand-citizens-subclass-444': 'visa-preview--parent-sub',
  '/citizenship/citizenship-by-descent': 'visa-preview--hub',
  '/citizenship/dual-citizenship': 'visa-preview--hub',
  '/citizenship/citizenship-test': 'visa-preview--hub',
  '/other-countries': 'visa-preview--hub',
  '/celebrity-visas': 'visa-preview--hub',
  '/medical-humanitarian': 'visa-preview--hub',
  '/transit-special-purpose': 'visa-preview--hub',
  '/maritime-crew': 'visa-preview--hub',
};

function HeroGraduateBadgeIcon() {
  return (
    <svg
      className="vp-badge-icon"
      viewBox="0 0 24 24"
      aria-hidden
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  );
}

const VP_LINK =
  'vp-link font-semibold text-[15px] text-[#1D5FA6] no-underline hover:text-[#164C85] hover:underline underline-offset-2 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2A4B]';

function PreviewTable({
  head,
  rows,
  colsLabel,
}: {
  head: string[];
  rows: string[][];
  colsLabel?: string;
}) {
  const cols =
    colsLabel === 'cols6' || head.length >= 6
      ? 'vp-dtable-cols6'
      : colsLabel === 'cols4' || head.length === 4
        ? 'vp-dtable-cols4'
        : colsLabel === 'cols3' || head.length === 3
          ? 'vp-dtable-cols3'
          : 'vp-dtable-cols2';
  const plain = true;
  return (
    <div className={`vp-dtable ${cols} ${plain ? 'vp-dtable-plain' : ''}`} role="table">
      <div className="vp-dtable-head" role="row">
        {head.map((h, i) => (
          <div key={i} role="columnheader">
            {h}
          </div>
        ))}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} className="vp-dtable-row" role="row">
          {row.map((cell, ci) => (
            <div
              key={ci}
              className={ci === 0 ? 'vp-dtable-c0' : ci === 1 ? 'vp-dtable-c1' : ci === 2 ? 'vp-dtable-c2' : 'vp-dtable-c3'}
              role={ci === 0 ? 'rowheader' : 'cell'}
              {...(head[ci] ? { 'data-l': head[ci] } : {})}
            >
              <RichText text={cell} linkClass={VP_LINK} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function PreviewTicks({
  items,
  alert,
  icon,
  twoCol,
}: {
  items: { x: string; c?: string[] }[];
  alert?: boolean;
  icon?: 'check' | 'x' | 'alert';
  twoCol?: boolean;
}) {
  const glyph =
    icon === 'x' ? (
      <X className="w-3.5 h-3.5" strokeWidth={2.6} />
    ) : icon === 'alert' || alert ? (
      <AlertTriangle className="w-3.5 h-3.5" />
    ) : (
      <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
    );
  return (
    <ul
      className={`vp-ticks${twoCol ? ' vp-ticks-cols2' : ''}${icon === 'x' || alert ? ' vp-ticks-xs' : ''}`}
    >
      {items.map((it, i) => (
        <li key={i}>
          <span className="vp-tk" aria-hidden>
            {glyph}
          </span>
          <span>
            <RichText text={it.x} linkClass={VP_LINK} />
            {it.c && it.c.length > 0 && (
              <ul className="mt-2 space-y-1.5 pl-3 border-l-2 border-[#d9e3f0]">
                {it.c.map((sub, j) => (
                  <li key={j} className="text-[15px] text-[#5b6b80]">
                    <RichText text={sub} linkClass={VP_LINK} />
                  </li>
                ))}
              </ul>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CardIcon({ svg }: { svg?: string }) {
  if (!svg) return null;
  return <span className="vp-tile-icon" dangerouslySetInnerHTML={{ __html: svg }} />;
}

function NarrowWrap({
  narrow,
  children,
}: {
  narrow?: boolean;
  children: React.ReactNode;
}) {
  if (!narrow) return <>{children}</>;
  return <div className="vp-narrow">{children}</div>;
}

function renderPreviewBlock(
  b: Block,
  key: number,
  section: ContentSection,
  opts: { proseColumn: boolean; inNarrowRun: boolean; standaloneTable?: boolean }
) {
  const wrapNarrow = !opts.proseColumn && !opts.inNarrowRun && Boolean(b.narrow);

  switch (b.t) {
    case 'p': {
      const mistakesFoot =
        section.id === 'mistakes' &&
        Boolean(b.x?.includes('quick review before lodging'));
      return (
        <NarrowWrap key={key} narrow={wrapNarrow}>
          <p
            className={`vp-body ${mistakesFoot ? 'vp-mistakes-foot' : ''} ${b.label === 'streams-lede' ? 'vp-streams-lede' : ''} ${b.label === 'lead2' ? 'vp-lead2' : ''} ${section.id === 'overview' && !b.label ? 'vp-narrow vp-body--center vp-body--lead' : ''} ${section.id === 'eligibility' && !b.label ? 'vp-narrow' : ''}`}
          >
            <RichText text={b.x!} linkClass={VP_LINK} />
          </p>
        </NarrowWrap>
      );
    }
    case 'h3':
      return (
        <NarrowWrap key={key} narrow={wrapNarrow}>
          <h3 className={b.label === 'sub4' ? 'vp-sub4' : 'vp-h3'}>{b.x}</h3>
        </NarrowWrap>
      );
    case 'quote':
      return (
        <div
          key={key}
          className={
            b.label === 'big' || section.callout
              ? 'vp-narrow vp-callout-big'
              : b.label === 'warn'
                ? 'vp-callout vp-callout-warn vp-narrow'
                : b.label === 'callout' && section.id === 'overview'
                  ? 'vp-callout vp-narrow vp-callout-after-streams'
                  : 'vp-callout vp-narrow'
          }
        >
          <p>
            <RichText text={b.x!} linkClass={VP_LINK} />
          </p>
        </div>
      );
    case 'note':
      return (
        <p key={key} className="vp-note">
          <ShieldCheck className="w-5 h-5" aria-hidden />
          <span>
            <RichText text={b.x!} linkClass={VP_LINK} />
          </span>
        </p>
      );
    case 'table':
      return (
        <div key={key} className={opts.standaloneTable ? 'vp-dtable-standalone' : undefined}>
          <PreviewTable head={b.head || []} rows={b.rows || []} colsLabel={b.label} />
        </div>
      );
    case 'cards': {
      const items = b.items || [];
      if (b.label === 'streams') {
        return (
          <div key={key} className="vp-streams">
            {items.map((it, j) => (
              <article key={j} className={`vp-stream-card ${it.label === 'on' ? 'vp-stream-card--on' : ''}`}>
                <span className="vp-tile" aria-hidden>
                  <CardIcon svg={it.icon} />
                </span>
                <div>
                  <h3>{it.x}</h3>
                  {it.c?.map((para, k) => (
                    <p key={k}>{para}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        );
      }
      if (b.label === 'eligx' || b.label === 'path-eligx') {
        return (
          <div key={key} className="vp-elig-grid">
            {items.map((it, j) => (
              <article
                key={j}
                className={`vp-elig-card${b.label === 'path-eligx' ? ' vp-elig-card--path' : ''}`}
              >
                {it.label ? <span className="vp-stp">{it.label}</span> : null}
                <h3>{it.x}</h3>
                {it.c?.map((para, k) => (
                  <p key={k}>
                    <RichText text={para} linkClass={VP_LINK} />
                  </p>
                ))}
                {it.ticks && it.ticks.length > 0 ? (
                  <PreviewTicks items={it.ticks.map((t) => ({ x: t }))} />
                ) : null}
              </article>
            ))}
          </div>
        );
      }
      if (b.label === 'related') {
        return (
          <div key={key} className="vp-related">
            {items.map((it, j) => (
              <Link key={j} href={it.href || '#'} className="vp-rel-card">
                <span className="vp-tile" aria-hidden>
                  <CardIcon svg={it.icon} />
                </span>
                <h3>{it.x}</h3>
                {it.c?.map((para, k) => (
                  <p key={k}>{para}</p>
                ))}
              </Link>
            ))}
          </div>
        );
      }
      const flexc = b.label === 'why-flexc';
      const g3 = b.label === 'why-g3' || b.label === 'why-us';
      const txtCard = flexc || b.label === 'why-g3';
      const gridClass = flexc ? 'vp-flexc' : `vp-why-grid${g3 ? ' vp-why-grid--g3' : ''}`;
      return (
        <div key={key} className={gridClass}>
          {items.map((it, j) => (
            <article
              key={j}
              className={`vp-why-card${txtCard ? ' vp-why-card--txt' : ''}${b.label === 'why-us' ? ' vp-why-card--us' : ''}`}
            >
              <span className="vp-tile" aria-hidden>
                <CardIcon svg={it.icon} />
              </span>
              <p>
                <RichText text={it.x} linkClass={VP_LINK} />
              </p>
            </article>
          ))}
        </div>
      );
    }
    case 'ul':
      if (section.kind === 'related' || section.id === 'related') {
        const items = b.items || [];
        const parsed = items.map((it) => {
          const m = /^\[([^\]]+)\]\(([^)]+)\)(?:[.\s—–-]+([\s\S]*))?$/.exec(it.x.trim());
          return m ? { title: m[1].trim(), href: m[2].trim(), desc: m[3]?.trim() || '' } : null;
        });
        if (parsed.length > 0 && parsed.every(Boolean)) {
          return (
            <div key={key} className="vp-related">
              {parsed.map((item, j) => (
                <Link key={j} href={item!.href} className="vp-rel-card">
                  <span className="vp-tile" aria-hidden>
                    <FileText className="w-6 h-6" />
                  </span>
                  <h3>{item!.title}</h3>
                  {item!.desc ? <p>{item!.desc}</p> : null}
                  <span className="vp-rel-go" aria-hidden>
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
              ))}
            </div>
          );
        }
        return (
          <ul key={key} className="vp-arrow-links">
            {items.map((it, j) => (
              <li key={j}>
                <span className="vp-arrow-links-row">
                  <ArrowRight className="vp-arrow-links-icon" aria-hidden />
                  <RichText text={it.x} linkClass={VP_LINK} />
                </span>
              </li>
            ))}
          </ul>
        );
      }
      if (
        b.label === 'mistakes-c2' ||
        b.label === 'mistakes' ||
        b.label === 'ticks-c2' ||
        b.label === 'ticks-card'
      ) {
        const twoCol = b.label === 'mistakes-c2' || b.label === 'ticks-c2';
        const isMistakes = b.label === 'mistakes-c2' || b.label === 'mistakes';
        return (
          <div
            key={key}
            className={`vp-elig-card${isMistakes ? ' vp-elig-card--mistakes' : ' vp-elig-card--check'}`}
          >
            <PreviewTicks
              items={b.items || []}
              icon={isMistakes ? 'x' : 'check'}
              twoCol={twoCol}
            />
          </div>
        );
      }
      return (
        <NarrowWrap key={key} narrow={wrapNarrow}>
          <PreviewTicks items={b.items || []} alert={b.label === 'alert'} />
        </NarrowWrap>
      );
    case 'ol': {
      const road = b.label === 'road' || b.label === 'road-one';
      return (
        <NarrowWrap key={key} narrow={wrapNarrow && !road}>
          <ol
            className={
              road
                ? `vp-road${b.label === 'road-one' ? ' vp-road-one' : ''}`
                : 'vp-steps'
            }
          >
            {(b.items || []).map((it, j) => (
              <li key={j}>
                <span className={road ? 'vp-road-n' : 'vp-step-n'}>
                  {road ? it.n ?? String(j + 1) : j + 1}
                </span>
                <span>
                  <RichText text={it.x} linkClass={VP_LINK} />
                </span>
              </li>
            ))}
          </ol>
        </NarrowWrap>
      );
    }
    case 'whyprocess': {
      return (
        <div key={key} className="vp-elig-grid mt-6">
          {b.why && b.why.length > 0 && (
            <article className="vp-elig-card">
              <h3>{b.whyTitle || 'Why choose Bansal Immigration'}</h3>
              <ul className="vp-ticks mt-4">
                {b.why.map((w, j) => (
                  <li key={j}>
                    <span className="vp-tk" aria-hidden>
                      <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                    </span>
                    <span>
                      <strong className="text-[#0d2a4b]">{w.title}:</strong> {w.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          )}
          {b.steps && b.steps.length > 0 && (
            <article className="vp-elig-card">
              <h3>{b.stepsTitle || 'Our process'}</h3>
              <ol className="vp-steps mt-4">
                {b.steps.map((st, j) => (
                  <li key={j}>
                    <span className="vp-step-n">{j + 1}</span>
                    <span>
                      <strong className="text-[#0d2a4b]">{st.title}:</strong> {st.desc}
                    </span>
                  </li>
                ))}
              </ol>
            </article>
          )}
        </div>
      );
    }
    case 'buttons': {
      const items = b.items || [];
      return (
        <div key={key} className="vp-btnrow mt-6" style={{ justifyContent: 'center' }}>
          {items.map((btn, j) => (
            <Link
              key={j}
              href={btn.href || '/book-an-appointment'}
              className={j === 0 ? 'vp-btn-gold' : 'vp-btn-light'}
            >
              {btn.label}
              <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
          ))}
        </div>
      );
    }
    default:
      return null;
  }
}

function PreviewBlocks({ section }: { section: ContentSection }) {
  const proseColumn = section.headingLayout === 'narrow';
  const blocks = section.blocks;
  const out: React.ReactNode[] = [];
  let i = 0;

  while (i < blocks.length) {
    const b = blocks[i];
    if (!proseColumn && b.narrow) {
      const start = i;
      const group: Block[] = [];
      while (i < blocks.length && blocks[i].narrow) {
        group.push(blocks[i]);
        i++;
      }
      const afterTable = start > 0 && blocks[start - 1].t === 'table';
      out.push(
        <div
          key={`narrow-run-${start}`}
          className={`vp-narrow vp-narrow-run${afterTable ? ' vp-narrow-after-table' : ''}`}
        >
          <div className="vp-blocks vp-blocks--prose">
            {group.map((bb, j) =>
              renderPreviewBlock(bb, j, section, { proseColumn: false, inNarrowRun: true })
            )}
          </div>
        </div>
      );
      continue;
    }
    out.push(renderPreviewBlock(b, i, section, { proseColumn, inNarrowRun: false }));
    i++;
  }

  return <div className={`vp-blocks ${proseColumn ? 'vp-blocks--prose' : ''}`}>{out}</div>;
}

function NarrowHeadingSection({ section }: { section: ContentSection }) {
  const blocks = section.blocks;
  const tableIdx = blocks.findIndex((b) => b.t === 'table');
  if (tableIdx === -1) {
    return (
      <>
        {section.h2 ? (
          <div className="vp-shd">
            <h2>{section.h2}</h2>
          </div>
        ) : null}
        <div className="vp-narrow vp-narrow-prose">
          <PreviewBlocks section={section} />
        </div>
      </>
    );
  }
  const before = blocks.slice(0, tableIdx);
  const table = blocks[tableIdx];
  const after = blocks.slice(tableIdx + 1);
  return (
    <>
      {section.h2 ? (
        <div className="vp-shd">
          <h2>{section.h2}</h2>
        </div>
      ) : null}
      {before.length > 0 ? (
        <div className="vp-narrow vp-narrow-prose">
          <PreviewBlocks section={{ ...section, blocks: before }} />
        </div>
      ) : null}
      {renderPreviewBlock(table, tableIdx, section, {
        proseColumn: false,
        inNarrowRun: false,
        standaloneTable: true,
      })}
      {after.length > 0 ? (
        <div className="vp-narrow vp-narrow-prose vp-narrow-after-table">
          <PreviewBlocks section={{ ...section, blocks: after }} />
        </div>
      ) : null}
    </>
  );
}

export default function VisaPreviewContent({
  c,
  crumbs,
  formSection,
}: {
  c: ContentPageData;
  crumbs: BreadcrumbItem[];
  formSection?: ContentSection;
}) {
  const body = c.sections.filter((s) => s.kind !== 'form');
  const calloutSec = body.find((s) => s.callout);
  const mainSections = body.filter((s) => !s.callout);
  const faqInsertAfter = mainSections.findIndex((s) => s.id === 'mistakes');

  const hasExplicitAlt = mainSections.some((s) => s.alt);

  const primary =
    c.hero.buttons.find((b) => b.href === '/book-an-appointment') || {
      label: 'Book a Consultation',
      href: '/book-an-appointment',
    };
  const secondary = c.hero.buttons.find((b) => b.href !== '/book-an-appointment' && !b.href.startsWith('tel:'));

  const heroBadge = c.hero.badge?.trim() || '';

  const renderSection = (s: ContentSection, idx: number) => (
    <section
      id={s.id}
      key={s.id}
      className={`vp-sec scroll-mt-28 ${(hasExplicitAlt ? s.alt : idx % 2 === 1) ? 'vp-sec--alt' : ''}`}
    >
      <div className="vp-wrap">
        {s.headingLayout === 'narrow' && s.h2 ? (
          <NarrowHeadingSection section={s} />
        ) : (
          <>
            {s.h2 && (
              <div className="vp-shd">
                <h2>{s.h2}</h2>
                {s.lede ? <p className="vp-lede">{s.lede}</p> : null}
              </div>
            )}
            <PreviewBlocks section={s} />
          </>
        )}
      </div>
    </section>
  );

  const variantClass = PAGE_VARIANT_CLASS[c.path];
  const rootClass = variantClass ? `visa-preview ${variantClass} bg-white` : 'visa-preview bg-white';

  return (
    <div className={rootClass}>
      <div className="vp-crumbs">
        <Breadcrumbs items={crumbs} className="vp-wrap" />
      </div>

      <section className="vp-hero">
        <div className="vp-wrap">
          <div className="vp-hero-inner">
            {heroBadge ? (
              <div className="vp-hero-badge-row">
                <span className="vp-badge">
                  <HeroGraduateBadgeIcon />
                  {heroBadge}
                </span>
              </div>
            ) : null}
            <h1>{c.hero.h1}</h1>
            {c.hero.intro.map((p, i) => (
              <p key={i} className="vp-lead">
                <RichText text={p} linkClass="vp-link font-semibold text-white underline decoration-[#F5A623]/80" />
              </p>
            ))}
            <div className="vp-btnrow">
              <Link href={primary.href} className="vp-btn-gold">
                {primary.label}
                <ArrowRight className="w-5 h-5" aria-hidden />
              </Link>
              {secondary && (
                <Link href={secondary.href} className="vp-btn-light">
                  {secondary.label}
                  <ArrowRight className="w-5 h-5" aria-hidden />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {calloutSec && (
        <section id={calloutSec.id} className="vp-sec scroll-mt-28">
          <div className="vp-wrap">
            <div className="vp-narrow">
              <PreviewBlocks section={calloutSec} />
            </div>
          </div>
        </section>
      )}

      {mainSections.map((s, idx) => (
        <React.Fragment key={s.id}>
          {renderSection(s, idx)}
          {c.faqs.length > 0 && idx === faqInsertAfter && (
            <section id="faqs" className="vp-faq-sec scroll-mt-28">
              <div className="vp-wrap">
                <div className="vp-shd">
                  <h2>Frequently Asked Questions</h2>
                </div>
                <PreviewFaqs faqs={c.faqs} linkClass={VP_LINK} />
              </div>
            </section>
          )}
        </React.Fragment>
      ))}

      {c.faqs.length > 0 && faqInsertAfter < 0 && (
        <section id="faqs" className="vp-faq-sec scroll-mt-28">
          <div className="vp-wrap">
            <div className="vp-shd">
              <h2>Frequently Asked Questions</h2>
            </div>
            <PreviewFaqs faqs={c.faqs} linkClass={VP_LINK} />
          </div>
        </section>
      )}

      {c.form && formSection ? (
        <section id="enquiry" className="vp-cta2 scroll-mt-28">
          <div className="vp-wrap">
            <div className="vp-cta2-grid">
              <div className="vp-cta2-form">
                <h2>{formSection.h2}</h2>
                {formSection.blocks
                  .filter((b) => b.t === 'p')
                  .map((b, i) => (
                    <p key={i} className={b.label === 'lead2' ? 'vp-lead2' : 'vp-lead3'}>
                      <RichText text={b.x!} linkClass="font-semibold text-white underline decoration-white/40" />
                    </p>
                  ))}
                <div className="vp-fcard">
                  <UnifiedContactForm
                    formSource={`content-${c.path.replace(/\//g, '-').replace(/^-/, '')}`}
                    formVariant="full"
                    showPhone
                    showSubject={false}
                    formTitle=""
                  />
                </div>
              </div>
              <div className="vp-cta2-info">
                <h2>Get Expert Help</h2>
                <p className="vp-lead3">
                  Call us on{' '}
                  <a href="tel:+61396021330" className="text-white font-semibold hover:underline">
                    +61 3 9602 1330
                  </a>{' '}
                  or email{' '}
                  <a
                    href="mailto:info@bansalimmigration.com.au"
                    className="text-white font-semibold hover:underline"
                  >
                    info@bansalimmigration.com.au
                  </a>
                  .{' '}
                  {c.path.includes('485')
                    ? 'Get a free consultation about your 485 application.'
                    : 'Get a free consultation about your visa application.'}
                </p>
                <ul>
                  {formSection.blocks
                    .filter((b) => b.t === 'ul' && b.label === 'offices')
                    .flatMap((b) => b.items || [])
                    .map((it, i) => {
                      const m = /^\*\*([^*]+):\*\*\s*(.*)$/.exec(it.x);
                      if (m) {
                        return (
                          <li key={i}>
                            <strong>{m[1]}</strong>
                            {m[2]}
                          </li>
                        );
                      }
                      return (
                        <li key={i}>
                          <RichText text={it.x} linkClass={VP_LINK} />
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="vp-cta2 vp-cta2--closing scroll-mt-28">
          <div className="vp-wrap vp-cta2-closing-inner">
            <h2>Ready to talk about your visa?</h2>
            <p className="vp-lead3">
              Tell us where you are now and where you want to be. We will explain your options in plain English.
            </p>
            <div className="vp-btnrow" style={{ justifyContent: 'center' }}>
              <Link href="/book-an-appointment" className="vp-btn-gold">
                Book a Consultation
                <ArrowRight className="w-5 h-5" aria-hidden />
              </Link>
              <a href="tel:+61396021330" className="vp-btn-light">
                <Phone className="w-5 h-5" aria-hidden />
                Call +61 3 9602 1330
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}