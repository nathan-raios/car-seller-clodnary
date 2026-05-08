import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin routes protection
  if (pathname.startsWith('/admin')) {
    const session = request.cookies.get('session');

    if (!session) {
      return NextResponse.redirect(new URL('/login?redirect=/admin', request.url));
    }

    // Additional role check would be done server-side
    // This is just a basic example
  }

  // Dashboard routes protection
  if (pathname.startsWith('/profil')) {
    const session = request.cookies.get('session');

    if (!session) {
      return NextResponse.redirect(new URL('/login?redirect=' + pathname, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/profil/:path*'],
};