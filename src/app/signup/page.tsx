'use client';

import { signupUser } from '@/actions/auth';
import Link from 'next/link';
import styles from '../login/page.module.css';
import { BookOpen } from 'lucide-react';
import { useActionState } from 'react';

export default function SignupPage() {
  const [state, formAction, isPending] = useActionState(signupUser, null as any);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <BookOpen className={styles.logo} />
          <h1>Create an Account</h1>
          <p>Join our interactive learning platform.</p>
        </div>
        
        <form action={formAction} className={styles.form}>
          {state?.error && (
            <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1rem' }}>
              {state.error}
            </div>
          )}
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="student@learnit.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isPending}>
            {isPending ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>Already have an account? <Link href="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
