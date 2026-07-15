import { loginInstructor } from '@/actions/auth';
import Link from 'next/link';
import styles from '../../login/page.module.css';
import { ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <ShieldCheck className={styles.logo} style={{ color: '#ef4444' }} />
          <h1>Instructor Portal</h1>
          <p>Sign in to manage courses and content.</p>
        </div>
        
        <form action={loginInstructor} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Work Email</label>
            <input type="email" id="email" name="email" placeholder="instructor@learnit.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn} style={{ background: '#ef4444' }}>
            Secure Login
          </button>
        </form>

        <div className={styles.footer}>
          <p><Link href="/login">← Back to Student Portal</Link></p>
        </div>
      </div>
    </div>
  );
}
