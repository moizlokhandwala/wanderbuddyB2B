import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // 1. Get the agent auth token from the cookies
  const agentToken = request.cookies.get('wanderbuddy_agent_token')?.value;

  // 2. Check if the user is trying to access a protected agent route
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard');

  // 3. Redirect unauthenticated agents trying to access protected routes
  if (isProtectedRoute && !agentToken) {
    const url = request.nextUrl.clone();
    url.pathname = '/'; // Redirect to the homepage to log in as agent
    return NextResponse.redirect(url);
  }

  // 4. If authenticated agent, or on a public route, continue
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
