import { NextRequest, NextResponse } from 'next/server';
import { loginWithPassword } from '@/lib/admin/auth';

export const dynamic = 'force-dynamic';

function loginRedirect(req: NextRequest, message?: string) {
  const url = new URL('/admin/login', req.url);
  if (message) url.searchParams.set('error', message);
  return NextResponse.redirect(url, 303);
}

export async function POST(req: NextRequest) {
  let email = '';
  let password = '';
  try {
    const formData = await req.formData();
    email = String(formData.get('email') || '');
    password = String(formData.get('password') || '');
  } catch {
    return loginRedirect(req, 'Invalid form submission.');
  }

  if (!email || !password) {
    return loginRedirect(req, 'Enter your email and password.');
  }

  try {
    const error = await loginWithPassword(email, password);
    if (error) return loginRedirect(req, error);
  } catch {
    return loginRedirect(req, 'Could not sign in right now. Please try again in a moment.');
  }

  return NextResponse.redirect(new URL('/admin', req.url), 303);
}