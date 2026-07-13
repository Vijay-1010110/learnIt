'use server';
import { cookies } from 'next/headers';
import { signAuth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function adminLogin(prevState: any, formData: FormData) {
  const password = formData.get('password') as string;

  if (!password) {
    return { error: 'Password is required' };
  }

  if (password === process.env.ADMIN_PASSWORD) {
    // Generate secure JWT
    const token = await signAuth({ role: 'admin' });

    // Set HTTP-only cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: 'admin_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12, // 12 hours
    });

    // Redirect to the dashboard
    redirect('/admin');
  } else {
    return { error: 'Invalid password' };
  }
}

export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_token');
  redirect('/admin/login');
}
