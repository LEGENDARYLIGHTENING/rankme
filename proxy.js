// Next.js 16 renamed the `middleware` file convention to `proxy`.
// Behaviour is identical; see node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md
import { NextResponse } from 'next/server';
import goneSlugs from './src/data/goneSlugs.json';
import legacyRedirects from './src/data/legacyRedirects.json';

const GONE_SLUGS_SET = new Set(goneSlugs);

// Literal (non-pattern) 301s from next.config.mjs, mirrored here so that a
// redirect composed with another middleware rule (www -> apex, /blog/<slug>/in/<region>
// -> /blog/<slug>) still resolves to its destination in a SINGLE hop instead of two.
// Pattern rules (":param", "*", "(...)") stay exclusively in next.config.mjs.
const LITERAL_REDIRECTS = new Map(
  legacyRedirects
    .filter((r) => typeof r.source === 'string' && !/[:*(]/.test(r.source))
    .map((r) => [r.source, r.destination])
);

const GONE_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'X-Robots-Tag': 'noindex',
};

// Collapse a path to the destination it would ultimately serve, so composed
// rules never emit a redirect chain. legacyRedirects.json contains no
// redirect-to-a-redirect entries, so a single lookup is sufficient; the loop
// guard below keeps that true even if one is added later.
function resolveFinalPath(inputPath) {
  let current = inputPath !== '/' && inputPath.endsWith('/') ? inputPath.slice(0, -1) : inputPath;

  if (current === '/home') {
    current = '/';
  }

  const seen = new Set([current]);
  for (let i = 0; i < 3; i += 1) {
    const next = LITERAL_REDIRECTS.get(current);
    if (!next || seen.has(next)) break;
    seen.add(next);
    current = next;
  }

  return current;
}

export function proxy(request) {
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
      // Resolve straight to the slug's final destination: stripping /in/<region>
      // and then letting next.config.mjs 301 the bare slug would cost two hops.
      const target = resolveFinalPath(`/blog/${inMatch[1]}`);
      return NextResponse.redirect(new URL(`${target}${search}`, request.url), 301);
    }
    const slug = strippedPath.slice('/blog/'.length);
    if (slug && !slug.includes('/') && GONE_SLUGS_SET.has(slug)) {
      return new NextResponse('410 Gone', { status: 410, headers: GONE_HEADERS });
    }
  }

  // 1. Force non-WWW canonical domain + strip trailing slash + resolve any literal
  //    legacy redirect in one 301 hop
  if (hostname.toLowerCase().startsWith('www.')) {
    const cleanHost = hostname.replace(/^www\./i, '');
    const protocol =
      hostname.includes('localhost') || hostname.includes('127.0.0.1') ? 'http' : 'https';
    return NextResponse.redirect(
      `${protocol}://${cleanHost}${resolveFinalPath(pathname)}${search}`,
      301
    );
  }

  // 2. Redirect legacy /home and /home/ alias to root /
  if (pathname === '/home' || pathname === '/home/') {
    return NextResponse.redirect(new URL(`/${search}`, request.url), 301);
  }

  // 3. Strip trailing slash (except root) with explicit 301, resolving any literal
  //    legacy redirect for the stripped path at the same time
  if (pathname !== '/' && pathname.endsWith('/')) {
    return NextResponse.redirect(new URL(`${resolveFinalPath(pathname)}${search}`, request.url), 301);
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
