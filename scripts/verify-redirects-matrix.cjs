/**
 * Static checks against next.config redirect list (Search Console matrix).
 * Run: node scripts/verify-redirects-matrix.cjs
 */
const { createRequire } = require('module');
const path = require('path');
const { pathToFileURL } = require('url');

const requireFromConfig = createRequire(path.join(__dirname, '../next.config.mjs'));
const legacyRedirects = requireFromConfig('./lib/legacy-redirects.json');
const legacyPrefixOverrides = requireFromConfig('./lib/legacy-prefix-overrides.json');

/** Mirrors next.config.mjs helpers */
function redirectSourceKey(source) {
  if (!source || source.includes(':')) return source;
  return source.endsWith('/') && source !== '/' ? source.slice(0, -1) : source;
}

function buildPublicIndexPhpRedirects(pathMap, overrides) {
  const list = [];
  const seen = new Set();
  const add = (item) => {
    const source = redirectSourceKey(item.source);
    const destination = item.destination;
    if (!source || !destination || source === destination || seen.has(source)) return;
    seen.add(source);
    list.push({ source, destination, permanent: true });
  };
  for (const [from, to] of Object.entries(overrides)) {
    add({ source: from, destination: to });
  }
  for (const [from, to] of Object.entries(pathMap)) {
    if (!from || !to || from.includes(':') || from.startsWith('/public') || from.startsWith('/index.php')) {
      continue;
    }
    const suffix = from === '/' ? '' : from;
    add({ source: `/public${suffix}`, destination: to });
    add({ source: `/index.php${suffix}`, destination: to });
  }
  add({ source: '/public', destination: '/' });
  add({ source: '/index.php', destination: '/' });
  add({ source: '/public/:path*', destination: '/:path*' });
  add({ source: '/index.php/:path*', destination: '/:path*' });
  return { list, seen };
}

async function loadAllRedirects() {
  const mod = await import(pathToFileURL(path.join(__dirname, '../next.config.mjs')).href);
  return mod.default.redirects();
}

/** Simplified Next-style matcher for our patterns (no host rules). */
function resolveRedirect(pathname, redirects) {
  const normalized = redirectSourceKey(pathname);
  const exact = redirects.find((r) => r.source === normalized && !r.has);
  if (exact) return { ...exact, hop: 1 };

  for (const r of redirects) {
    if (r.has) continue;
    const src = r.source;
    if (!src.includes(':path*')) continue;
    const prefix = src.replace('/:path*', '');
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      const rest = normalized.slice(prefix.length).replace(/^\//, '');
      const dest = r.destination.replace('/:path*', rest ? `/${rest}` : '');
      return { source: src, destination: dest, permanent: r.permanent, statusCode: r.statusCode, hop: 1 };
    }
  }
  return null;
}

function followChain(pathname, redirects, max = 5) {
  const hops = [];
  let current = pathname;
  for (let i = 0; i < max; i++) {
    const hit = resolveRedirect(current, redirects);
    if (!hit) break;
    hops.push({ from: current, to: hit.destination });
    if (hit.destination.startsWith('http')) break;
    current = hit.destination.split('#')[0];
    if (current === hops[hops.length - 1].from) break;
  }
  return hops;
}

const expectations = [
  { path: '/public/contact', want: '/contact', maxHops: 1 },
  { path: '/public/afp-national-police-check', want: '/afp-national-police-check', maxHops: 1 },
  { path: '/index.php/contact', want: '/contact', maxHops: 1 },
  { path: '/public', want: '/', maxHops: 1 },
  { path: '/index.php', want: '/', maxHops: 1 },
  { path: '/public/why-choose', want: '/about', maxHops: 1 },
  { path: '/index.php/mission-vision', want: '/about', maxHops: 1 },
  {
    path: '/public/skilled-migration/skilled-nominated-visa-subclass-190',
    want: '/migrate-to-australia/skilled-nominated-visa-subclass-190',
    maxHops: 1,
  },
  {
    path: '/public/family-visa/child-visa-101',
    want: '/family-visa/child-visa-subclass-101',
    maxHops: 1,
  },
  {
    path: '/public/skilled-migration/skilled-work-regional-provisional-visa-subclass-491',
    want: '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
    maxHops: 1,
  },
  {
    path: '/skilled-migration/skilled-work-regional-provisional-visa-subclass-491',
    want: '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
    maxHops: 1,
  },
  {
    path: '/public/business-visas/business-innovation-investment-provisional-188',
    want: '/business-visa/business-innovation-and-investment-provisional-visa-subclass-188',
    maxHops: 1,
  },
  {
    path: '/business-visas/business-innovation-investment-provisional-188',
    want: '/business-visa/business-innovation-and-investment-provisional-visa-subclass-188',
    maxHops: 1,
  },
  {
    path: '/public/business-visas/business-talent-permanent-132',
    want: '/business-visa/business-talent-permanent-visa-subclass-132',
    maxHops: 1,
  },
  {
    path: '/business-visas/business-talent-permanent-132',
    want: '/business-visa/business-talent-permanent-visa-subclass-132',
    maxHops: 1,
  },
  {
    path: '/public/migrate-to-australia/national-innovation-visa',
    want: '/migrate-to-australia/national-innovation-visa-858',
    maxHops: 1,
  },
  {
    path: '/migrate-to-australia/national-innovation-visa',
    want: '/migrate-to-australia/national-innovation-visa-858',
    maxHops: 1,
  },
  {
    path: '/public/family-visa/dependent-child-visa-subclass-445',
    want: '/family-visa/dependent-child-visa',
    maxHops: 1,
  },
  {
    path: '/family-visa/dependent-child-visa-subclass-445',
    want: '/family-visa/dependent-child-visa',
    maxHops: 1,
  },
  {
    path: '/contributory-aged-parent-visa-subclass-864',
    want: '/family-visa/contributory-aged-parent-visa-subclass-864',
    maxHops: 1,
  },
  { path: '/how-to-claim-regional-points', want: '/migrate-to-australia/how-to-claim-regional-points', maxHops: 1 },
  { path: '/student-extension', want: '/study-australia/student-visa-extension', maxHops: 1 },
  {
    path: '/can-taxi-drivers-get-pr-australia-dama',
    want: '/blogs/can-taxi-drivers-get-permanent-residency-in-australia-under-dama',
    maxHops: 1,
  },
  {
    path: '/distinguished-talent-visa-onshore-subclass-858/',
    want: '/migrate-to-australia/national-innovation-visa-858',
    maxHops: 1,
  },
  { path: '/indian-police-check', want: '/afp-national-police-check', maxHops: 1 },
  { path: '/australian-sector-struggling-massive-labour-shortage', want: null, maxHops: 0 },
];

async function main() {
  const redirects = await loadAllRedirects();
  const appRedirects = redirects.filter((r) => !r.has);

  let failed = 0;
  for (const { path: p, want, maxHops } of expectations) {
    const chain = followChain(p, appRedirects);
    const final = chain.length ? chain[chain.length - 1].to.split('#')[0] : p;
    const hops = chain.length;

    if (want === null) {
      if (hops > 0) {
        console.error(`FAIL ${p}: expected no redirect, got ${JSON.stringify(chain)}`);
        failed++;
      } else {
        console.log(`OK   ${p} (no redirect in config → will 404 if no page)`);
      }
      continue;
    }

    if (final !== want || hops > maxHops) {
      console.error(`FAIL ${p}: final=${final} hops=${hops} chain=${JSON.stringify(chain)}`);
      failed++;
    } else {
      console.log(`OK   ${p} → ${final} (${hops} hop)`);
    }
  }

  // Expanded prefix count sanity
  const prefix = buildPublicIndexPhpRedirects(
    { ...legacyRedirects, ...legacyPrefixOverrides },
    legacyPrefixOverrides,
  );
  console.log(`\nPrefix rules generated: ${prefix.list.length}`);
  console.log(`Total next.config redirects: ${redirects.length}`);

  if (failed) {
    process.exit(1);
  }
  console.log('\nAll matrix checks passed (static resolver; confirm on running server).');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});