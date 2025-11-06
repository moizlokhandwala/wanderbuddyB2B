import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Demo mode - simplified middleware for presentation
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  console.log('🛡️ MIDDLEWARE (DEMO MODE):', pathname);
  
  // For demo - always allow all routes
  if (pathname.startsWith('/api/')) {
    console.log('🛡️ MIDDLEWARE: API route, allowing through');
    return NextResponse.next();
  }

  console.log('🛡️ MIDDLEWARE: DEMO MODE - allowing all access');
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
