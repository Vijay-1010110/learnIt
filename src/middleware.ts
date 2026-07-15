import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuth } from './lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
    // Exclude the login page itself to prevent redirect loops
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }

    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      const payload = await verifyAuth(token);
      
      if (payload.role !== 'INSTRUCTOR' && payload.role !== 'SUPER_ADMIN') {
        // Logged in as student, redirect to student dashboard
        return NextResponse.redirect(new URL('/dashboard?error=unauthorized', request.url));
      }
    } catch (err) {
      // Invalid or expired token
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }


  // Protect /super-admin routes with Blackhole logic
  if (pathname.startsWith('/super-admin')) {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      // Blackhole: Pretend the route doesn't exist to scanners
      return new NextResponse(null, { status: 404 });
    }

    try {
      const payload = await verifyAuth(token);
      
      if (payload.role !== 'SUPER_ADMIN') {
        // Blackhole
        return new NextResponse(null, { status: 404 });
      }
    } catch (err) {
      // Blackhole
      return new NextResponse(null, { status: 404 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/super-admin/:path*'],
};
