import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuth } from './lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Prevent logged-in users from accessing login/signup pages
  if (pathname === '/login' || pathname === '/signup' || pathname === '/admin/login') {
    const token = request.cookies.get('auth_token')?.value;
    if (token) {
      try {
        const payload = await verifyAuth(token);
        if (payload.role === 'INSTRUCTOR' || payload.role === 'SUPER_ADMIN') {
           return NextResponse.redirect(new URL('/admin/analytics', request.url));
        } else {
           return NextResponse.redirect(new URL('/dashboard', request.url));
        }
      } catch (err) {
        // invalid token, let them access the auth page
      }
    }
    return NextResponse.next();
  }

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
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


  // Protect /citadel-os-8x9q2 routes with Blackhole logic
  if (pathname.startsWith('/citadel-os-8x9q2')) {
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
  matcher: ['/admin/:path*', '/citadel-os-8x9q2/:path*', '/login', '/signup', '/admin/login'],
};
