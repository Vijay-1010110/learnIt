'use server';

import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signAuth } from '@/lib/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginUser(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  if (!email || !password) return { error: 'Email and password are required' };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'Invalid credentials' };

  const passwordMatch = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatch) return { error: 'Invalid credentials' };

  const token = await signAuth({ userId: user.id, role: 'STUDENT' });
  const cookieStore = await cookies();
  cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });

  redirect('/dashboard');
}

export async function signupUser(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;

  if (!email || !password || !name) return { error: 'All fields are required' };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: 'Email already exists' };

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, passwordHash, name }
  });

  const token = await signAuth({ userId: user.id, role: 'STUDENT' });
  const cookieStore = await cookies();
  cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });

  redirect('/dashboard');
}

export async function loginInstructor(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) return { error: 'Email and password are required' };

  // Check Instructor table
  const instructor = await prisma.instructor.findUnique({ where: { email } });
  if (instructor) {
    const passwordMatch = await bcrypt.compare(password, instructor.passwordHash);
    if (passwordMatch) {
      const token = await signAuth({ userId: instructor.id, role: 'INSTRUCTOR' });
      const cookieStore = await cookies();
      cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });
      redirect('/admin/courses');
    }
  }

  // Check SuperAdmin table fallback
  const superAdmin = await prisma.superAdmin.findUnique({ where: { email } });
  if (superAdmin) {
    const passwordMatch = await bcrypt.compare(password, superAdmin.passwordHash);
    if (passwordMatch) {
      const token = await signAuth({ userId: superAdmin.id, role: 'SUPER_ADMIN' });
      const cookieStore = await cookies();
      cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });
      redirect('/citadel-os-8x9q2');
    }
  }

  return { error: 'Invalid instructor credentials' };
}

export async function applyInstructor(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const reason = formData.get('reason') as string;

  if (!email || !reason) return { error: 'All fields are required' };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'You must have a student account first' };

  await prisma.instructorApplication.create({
    data: { userId: user.id, reason }
  });

  return { success: true };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
  redirect('/login');
}

export async function devAutoLoginSuperAdmin() {
  if (process.env.NODE_ENV !== 'development') return;
  const superAdmin = await prisma.superAdmin.findUnique({ where: { email: 'super@admin.com' } });
  if (superAdmin) {
    const token = await signAuth({ userId: superAdmin.id, role: 'SUPER_ADMIN' });
    const cookieStore = await cookies();
    cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });
    redirect('/citadel-os-8x9q2');
  }
}

export async function devAutoLoginInstructor() {
  if (process.env.NODE_ENV !== 'development') return;
  const instructor = await prisma.instructor.findUnique({ where: { email: 'admin@admin.com' } });
  if (instructor) {
    const token = await signAuth({ userId: instructor.id, role: 'INSTRUCTOR' });
    const cookieStore = await cookies();
    cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });
    redirect('/admin/courses');
  }
}

export async function devAutoLoginStudent() {
  if (process.env.NODE_ENV !== 'development') return;
  const user = await prisma.user.findFirst(); // grab any student
  if (user) {
    const token = await signAuth({ userId: user.id, role: 'STUDENT' });
    const cookieStore = await cookies();
    cookieStore.set('auth_token', token, { httpOnly: true, secure: true, path: '/' });
    redirect('/dashboard');
  }
}
