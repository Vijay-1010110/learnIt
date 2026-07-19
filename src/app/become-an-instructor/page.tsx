'use client';

import { applyInstructor } from '@/actions/auth';
import Link from 'next/link';
import styles from '../login/page.module.css';
import { Presentation } from 'lucide-react';
import { useActionState } from 'react';

export default function BecomeInstructorPage() {
  const [state, action, isPending] = useActionState(applyInstructor, undefined);

  return (
    <div className={styles.container}>
      <div className={styles.card} style={{ maxWidth: '600px' }}>
        <div className={styles.header}>
          <Presentation className={styles.logo} style={{ color: '#8b5cf6' }} />
          <h1>Become an Instructor</h1>
          <p>Share your knowledge and help students learn interactively.</p>
        </div>
        
        <div style={{ marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Eligibility Criteria</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Must have an active Student account.</li>
            <li>Demonstrated expertise in Mathematics, Physics, or Computer Science.</li>
            <li>Commitment to building interactive, Sandbox-driven content.</li>
          </ul>
        </div>

        {state?.success && (
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #22c55e', textAlign: 'center' }}>
            Application submitted successfully! We will review it shortly.
          </div>
        )}

        {state?.error && (
          <div className={styles.errorBanner}>{state.error}</div>
        )}

        <form action={action} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Your Student Email</label>
            <input type="email" id="email" name="email" placeholder="student@learnit.com" required />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="reason">Why do you want to teach?</label>
            <textarea 
              id="reason" 
              name="reason" 
              placeholder="Tell us about your background and what courses you want to create..." 
              required
              style={{
                padding: '0.875rem 1rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                fontSize: '1rem',
                minHeight: '120px',
                resize: 'vertical'
              }}
            />
          </div>

          <button type="submit" className={styles.submitBtn} style={{ background: '#8b5cf6' }} disabled={isPending}>
            {isPending ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>

        <div className={styles.footer}>
          <p><Link href="/login">← Back to Login</Link></p>
        </div>
      </div>
    </div>
  );
}
