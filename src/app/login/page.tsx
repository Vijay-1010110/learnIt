'use client';

import { loginUser } from '@/actions/auth';
import Link from 'next/link';
import styles from './page.module.css';
import { BookOpen } from 'lucide-react';
import { useActionState } from 'react';
import { devAutoLoginStudent } from '@/actions/auth';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginUser, null as any);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <BookOpen className={styles.logo} />
          <h1>Welcome Back</h1>
          <p>Sign in to continue your learning journey.</p>
        </div>
        
        <form action={formAction} className={styles.form}>
          {state?.error && (
            <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1rem' }}>
              {state.error}
            </div>
          )}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="student@learnit.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isPending}>
            {isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>Don&apos;t have an account? <Link href="/signup">Sign up</Link></p>
          <p className={styles.instructorLink}><Link href="/become-an-instructor">Want to teach?</Link></p>
        </div>

        {process.env.NODE_ENV === 'development' && (
          <div style={{ marginTop: '2rem', padding: '1rem', border: '1px dashed var(--accent-blue)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--accent-blue)', marginBottom: '0.5rem', fontWeight: 'bold' }}>DEV MODE BYPASS</p>
            <form action={devAutoLoginStudent}>
              <button type="submit" style={{ width: '100%', padding: '0.5rem', background: 'rgba(49, 130, 206, 0.1)', color: 'var(--accent-blue)', border: '1px solid rgba(49, 130, 206, 0.3)', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer' }}>Quick Login as Student</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
