'use client';

import { loginInstructor } from '@/actions/auth';
import Link from 'next/link';
import styles from '../../login/page.module.css';
import { ShieldCheck } from 'lucide-react';
import { useActionState } from 'react';
import { devAutoLoginInstructor, devAutoLoginSuperAdmin } from '@/actions/auth';

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginInstructor, null as any);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <ShieldCheck className={styles.logo} style={{ color: '#ef4444' }} />
          <h1>Instructor Portal</h1>
          <p>Sign in to manage courses and content.</p>
        </div>
        
        <form action={formAction} className={styles.form}>
          {state?.error && (
            <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1rem' }}>
              {state.error}
            </div>
          )}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Work Email</label>
            <input type="email" id="email" name="email" placeholder="instructor@learnit.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn} style={{ background: '#ef4444' }} disabled={isPending}>
            {isPending ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>

        <div className={styles.footer}>
          <p><Link href="/login">← Back to Student Portal</Link></p>
        </div>

        {process.env.NODE_ENV === 'development' && (
          <div style={{ marginTop: '2rem', padding: '1rem', border: '1px dashed #ef4444', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: '#ef4444', marginBottom: '0.5rem', fontWeight: 'bold' }}>DEV MODE BYPASS</p>
            <form action={devAutoLoginInstructor} style={{ marginBottom: '0.5rem' }}>
              <button type="submit" style={{ width: '100%', padding: '0.5rem', background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer' }}>Quick Login as Instructor</button>
            </form>
            <form action={devAutoLoginSuperAdmin}>
              <button type="submit" style={{ width: '100%', padding: '0.5rem', background: '#111827', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer' }}>Quick Login as Super Admin</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
