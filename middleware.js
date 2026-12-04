import { NextResponse } from 'next/server';
import goneSlugs from './src/data/goneSlugs.json';

const GONE_SLUGS_SET = new Set(goneSlugs);

const GONE_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'X-Robots-Tag': 'noindex',
};

export function middleware(request) {
  const { pathname, search } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  const strippedPath =
    pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  // 0. Serve HTTP 410 Gone for archived paths, /blog/<gone-slug>, and /blog/<gone-slug>/in/<region> directly
  const relPath = strippedPath.startsWith('/') ? strippedPath.slice(1) : strippedPath;
  if (relPath && GONE_SLUGS_SET.has(relPath)) {
    return new NextResponse('410 Gone', { status: 410, headers: GONE_HEADERS });
  }
  if (strippedPath.startsWith('/blog/')) {
    const inMatch = strippedPath.match(/^\/blog\/([^/]+)\/in\/.+$/);
    if (inMatch) {
      if (GONE_SLUGS_SET.has(inMatch[1])) {
        return new NextResponse('410 Gone', { status: 410, headers: GONE_HEADERS });
      }
      return NextResponse.redirect(new URL(`/blog/${inMatch[1]}${search}`, request.url), 301);
    }
    const slug = strippedPath.slice('/blog/'.length);
    if (slug && !slug.includes('/') && GONE_SLUGS_SET.has(slug)) {
      return new NextResponse('410 Gone', { status: 410, headers: GONE_HEADERS });
    }
  }

  // 1. Force non-WWW canonical domain + strip trailing slash in one 301 hop
  if (hostname.toLowerCase().startsWith('www.')) {
    const cleanHost = hostname.replace(/^www\./i, '');
    const protocol =
      hostname.includes('localhost') || hostname.includes('127.0.0.1') ? 'http' : 'https';
    return NextResponse.redirect(`${protocol}://${cleanHost}${strippedPath}${search}`, 301);
  }

  // 2. Redirect legacy /home and /home/ alias to root /
  if (pathname === '/home' || pathname === '/home/') {
    return NextResponse.redirect(new URL(`/${search}`, request.url), 301);
  }

  // 3. Strip trailing slash (except root) with explicit 301
  if (pathname !== '/' && pathname.endsWith('/')) {
    return NextResponse.redirect(new URL(`${strippedPath}${search}`, request.url), 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, images, and public files with extensions
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|xml|txt)$).*)',
  ],
};
