import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuth } from '@/lib/auth';

export async function middleware(req: NextRequest) {
  // We only want to protect routes that start with /admin
  const path = req.nextUrl.pathname;
  
  if (path.startsWith('/admin')) {
    // Let the login page through
    if (path === '/admin/login') {
      return NextResponse.next();
    }

    // Check for the auth cookie
    const token = req.cookies.get('auth_token')?.value || req.cookies.get('admin_token')?.value;

    if (!token) {
      // No token found, redirect to login
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }

    try {
      // Verify the token
      const payload = await verifyAuth(token);
      
      // Allow legacy admin or new ADMIN / SUPER_ADMIN
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const role = (payload as any).role;
      if (role !== 'admin' && role !== 'ADMIN' && role !== 'SUPER_ADMIN') {
        throw new Error('Invalid role');
      }
      return NextResponse.next();
    } catch (err) {
      // Token is invalid or expired
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }

  // Not an admin route, let it through
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
