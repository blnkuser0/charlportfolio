import { NextResponse } from 'next/server';

/*
  Temporary: the original Vercel account (cenarvaez.vercel.app) is locked, so the
  live site with the AI chat now runs on charlportfolio.vercel.app. The old host
  still deploys from GitHub, so it forwards visitors to the new one.
  Remove OLD_HOST once access to the original account is restored.
*/
const OLD_HOST = 'cenarvaez.vercel.app';
const NEW_ORIGIN = 'https://charlportfolio.vercel.app';

/* Old multi-page routes that now live as sections on the home page */
const LEGACY_PATHS = new Set(['/home', '/about', '/tech-stack', '/experience', '/certificates', '/contact']);

export function middleware(request) {
  const { pathname, search } = request.nextUrl;

  if (request.headers.get('host') === OLD_HOST) {
    const target = LEGACY_PATHS.has(pathname) ? '/' : `${pathname}${search}`;
    // 307 (temporary) so browsers don't cache it once the old account is back
    return NextResponse.redirect(new URL(target, NEW_ORIGIN), 307);
  }

  if (LEGACY_PATHS.has(pathname)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Everything except Next.js build assets and image optimization
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
