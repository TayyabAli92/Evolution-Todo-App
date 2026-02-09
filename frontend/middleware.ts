import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // For now, allow all routes without authentication
  // In a real implementation, we would check for session cookies
  if (pathname.startsWith('/dashboard') && pathname !== '/dashboard') {
    // Redirect to login if trying to access specific dashboard pages without auth
    // For now, we'll allow access for testing purposes
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup']
};