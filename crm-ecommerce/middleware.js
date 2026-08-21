import { NextResponse } from 'next/server';

/**
 * Lightweight JWT payload decoder — no signature verification.
 * Full verification happens inside API routes (Node.js runtime).
 * Edge Runtime cannot run `jsonwebtoken`, so we only inspect the role claim here.
 */
function decodePayload(token) {
  try {
    const base64 = token.split('.')[1];
    const json = atob(base64.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get('token')?.value;
  const payload = token ? decodePayload(token) : null;
  const role = payload?.role ?? null;

  // --- Admin routes (except /admin/login) ---
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (role !== 'admin' && role !== 'employee') {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // --- Customer account routes ---
  if (pathname.startsWith('/account')) {
    if (role !== 'customer') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/account/:path*'],
};
