import { createHmac, timingSafeEqual } from 'crypto';

export const ACTION_LINK_TTL_DAYS = 90;

export type AppointmentAction = 'cancel' | 'confirm' | 'reschedule';

function secret() {
  return process.env.ADMIN_SESSION_SECRET?.trim() || 'appointment-action-link';
}

function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001').replace(/\/$/, '');
}

function payload(id: number, action: AppointmentAction, version: number, exp: number, token: string) {
  return `${id}|${action}|${version}|${exp}|${token}`;
}

export function actionVersion(value: unknown) {
  const version = Number(value);
  return Number.isInteger(version) && version > 0 ? version : 1;
}

export function signActionLink(input: {
  id: number;
  action: AppointmentAction;
  version: number;
  token: string;
  exp?: number;
}) {
  const exp = input.exp ?? Math.floor(Date.now() / 1000) + ACTION_LINK_TTL_DAYS * 24 * 60 * 60;
  const version = actionVersion(input.version);
  const sig = createHmac('sha256', secret())
    .update(payload(input.id, input.action, version, exp, input.token))
    .digest('hex');
  return { exp, version, sig };
}

export function actionLinkUrl(input: {
  id: number;
  action: AppointmentAction;
  version: number;
  token: string;
}) {
  const signed = signActionLink(input);
  const params = new URLSearchParams({
    v: String(signed.version),
    exp: String(signed.exp),
    sig: signed.sig,
  });
  return `${siteUrl()}/appointment/${input.id}/${input.action}?${params.toString()}`;
}

export function emailButtonUrls(input: { id: number; version: number; token: string }) {
  if (!input.id || !input.token) return null;
  return {
    cancel: actionLinkUrl({ ...input, action: 'cancel' }),
    reschedule: actionLinkUrl({ ...input, action: 'reschedule' }),
    confirm: actionLinkUrl({ ...input, action: 'confirm' }),
  };
}

export function verifyActionLink(input: {
  id: number;
  action: AppointmentAction;
  version: number;
  token: string;
  exp: string | number | null | undefined;
  sig: string | null | undefined;
  currentVersion: number;
}) {
  const exp = Number(input.exp);
  const version = actionVersion(input.version);
  const sig = String(input.sig || '');
  if (!input.id || !input.token || !sig || !Number.isInteger(exp)) return false;
  if (exp < Math.floor(Date.now() / 1000)) return false;
  if (version !== actionVersion(input.currentVersion)) return false;

  const expected = createHmac('sha256', secret())
    .update(payload(input.id, input.action, version, exp, input.token))
    .digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(sig, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
