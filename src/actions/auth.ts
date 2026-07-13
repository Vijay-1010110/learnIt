'use server';
import { cookies } from 'next/headers';
import { signAuth, AuthPayload } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function adminLogin(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and Password are required' };
  }

  // Find user
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    return { error: 'Invalid credentials' };
  }

  // Compare password hash
  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return { error: 'Invalid credentials' };
  }

  // Generate secure JWT
  const payload: AuthPayload = {
    userId: user.id,
    role: user.role as 'STUDENT' | 'ADMIN' | 'SUPER_ADMIN',
  };
  
  const token = await signAuth(payload);

  // Set HTTP-only cookie
  const cookieStore = await cookies();
  cookieStore.set({
    name: 'auth_token',
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // Redirect to the dashboard
  redirect('/admin');
}

export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
  cookieStore.delete('admin_token'); // Clear legacy token too
  redirect('/admin/login');
}
