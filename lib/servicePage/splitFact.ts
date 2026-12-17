import { plainText } from '@/lib/content';

/** Matches AUD amounts including thousands separators (e.g. AUD 6,135, AUD $7,250). */
const AUD_AMOUNT = String.raw`AUD\s*\$?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{2})?`;

export function splitFact(raw: string): { main: string; sub?: string } {
  const clean = plainText(raw).trim();
  const lower = clean.toLowerCase();

  if (lower === 'check the home affairs guide') {
    return { main: 'Varies', sub: 'Check the Home Affairs guide' };
  }
  if (lower.startsWith('no set time')) {
    return { main: 'No set time', sub: "Check the Department's guide" };
  }
  if (lower.includes('pathway to australian citizenship')) {
    return { main: 'Citizenship', sub: 'Pathway to Australian citizenship' };
  }
  if (lower.includes('australian citizenship after permanent residence')) {
    return { main: 'Citizenship', sub: 'After permanent residence' };
  }
  if (lower.includes('subclass 191')) {
    return { main: 'Subclass 191', sub: 'Pathway to permanent residence' };
  }
  if (lower.includes('pathway to permanent residen')) {
    return { main: 'Permanent Residency', sub: 'Subject to eligibility' };
  }
  if (lower.includes('not the aud 630')) {
    return { main: 'See pricing table', sub: 'Separate from AUD 630 charge' };
  }

  const audPairRe = new RegExp(
    `^(${AUD_AMOUNT})\\s+for\\s+[^,]+,\\s*or\\s+(${AUD_AMOUNT})`,
    'i',
  );
  const audPairMatch = clean.match(audPairRe);
  if (audPairMatch) {
    return { main: `From ${audPairMatch[1]}`, sub: `${audPairMatch[2]} onshore from 28 Nov 2026` };
  }

  const audLeadRe = new RegExp(`^(${AUD_AMOUNT})\\s+(.+)$`, 'i');
  const audMatch = clean.match(audLeadRe);
  if (audMatch) {
    return { main: audMatch[1], sub: audMatch[2] };
  }

  const audOnlyRe = new RegExp(`^(${AUD_AMOUNT})$`, 'i');
  const audOnly = clean.match(audOnlyRe);
  if (audOnly) {
    return { main: audOnly[1] };
  }

  const daysMatch = clean.match(/^(\d+\s+days)\s+(.+)$/i);
  if (daysMatch) {
    return { main: daysMatch[1], sub: daysMatch[2] };
  }

  const placesMatch = clean.match(/^(\d+)\s+for\s+([^,]+),/i);
  if (placesMatch) {
    return { main: `${placesMatch[1]} places`, sub: `${placesMatch[2]} allocation` };
  }

  if (lower.startsWith('closed')) {
    return { main: 'Closed', sub: clean.length > 7 ? clean : 'To new applications' };
  }

  const labourStreamMatch = clean.match(/^Labour Agreement stream of (.+)$/i);
  if (labourStreamMatch) {
    return { main: labourStreamMatch[1].trim(), sub: 'Labour Agreement stream' };
  }

  if (lower.startsWith('an employer endorsed for ')) {
    return {
      main: 'Endorsed employer',
      sub: clean.slice('An employer endorsed for '.length).trim(),
    };
  }

  if (lower.startsWith('only if that agreement includes')) {
    return { main: 'When included', sub: 'If the agreement allows it for the occupation' };
  }

  const parenMatch = clean.match(/^([^(]+)\s*\(([^)]+)\)$/);
  if (parenMatch) {
    return { main: parenMatch[1].trim(), sub: parenMatch[2].trim() };
  }

  const dotIdx = clean.indexOf('. ');
  if (dotIdx > 0) {
    return { main: clean.slice(0, dotIdx), sub: clean.slice(dotIdx + 2) };
  }

  const commaIdx = clean.indexOf(', ');
  if (commaIdx > 0 && commaIdx <= 24) {
    const afterComma = clean.charAt(commaIdx + 2);
    if (!/\d/.test(afterComma)) {
      return { main: clean.slice(0, commaIdx), sub: clean.slice(commaIdx + 2) };
    }
  }

  if (clean.length > 36) {
    const punctBreak = clean.search(/[.;]\s/);
    if (punctBreak > 0 && punctBreak <= 40) {
      return { main: clean.slice(0, punctBreak), sub: clean.slice(punctBreak + 2) };
    }
    const wordBreak = clean.lastIndexOf(' ', 34);
    if (wordBreak > 12) {
      return { main: clean.slice(0, wordBreak), sub: clean.slice(wordBreak + 1) };
    }
  }

  return { main: clean };
}