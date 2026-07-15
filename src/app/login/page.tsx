import { loginUser } from '@/actions/auth';
import Link from 'next/link';
import styles from './page.module.css';
import { BookOpen } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <BookOpen className={styles.logo} />
          <h1>Welcome Back</h1>
          <p>Sign in to continue your learning journey.</p>
        </div>
        
        <form action={loginUser} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="student@learnit.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <div className={styles.footer}>
          <p>Don&apos;t have an account? <Link href="/signup">Sign up</Link></p>
          <p className={styles.instructorLink}><Link href="/become-an-instructor">Want to teach?</Link></p>
        </div>
      </div>
    </div>
  );
}
