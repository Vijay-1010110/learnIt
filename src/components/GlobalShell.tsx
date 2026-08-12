'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/actions/auth';
import styles from './GlobalShell.module.css';
import { LayoutDashboard, Compass, LogOut, Settings, User, Zap, Menu, X, Sparkles } from 'lucide-react';
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";

export default function GlobalShell({ 
  children, 
  session,
  isPro = false
}: { 
  children: React.ReactNode; 
  session: any;
  isPro?: boolean;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);
  
  const isLesson = pathname.startsWith('/lessons');
  const isAdmin = pathname.startsWith('/admin');
  const isCheckout = pathname.startsWith('/checkout');
  const isLogin = pathname.startsWith('/login');
  const isSignup = pathname.startsWith('/signup');
  
  if (isLesson || isAdmin || isCheckout || isLogin || isSignup) {
    return <>{children}</>;
  }

  const isStudent = session?.role === 'STUDENT';

  if (isStudent) {
    return (
      <div className={styles.container}>
        {/* Mobile Header */}
        <div className={styles.mobileHeader}>
          <Link href="/dashboard" className={styles.logoLink}>
            <div className={styles.logoBadge}>L</div>
            <span className={styles.logoText}>LearnIt</span>
            {isPro && <span className={styles.proChip}>PRO</span>}
          </Link>
          <button className={styles.menuButton} onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={22} />
          </button>
        </div>

        {/* Mobile Backdrop */}
        {isMobileMenuOpen && (
          <div className={styles.mobileBackdrop} onClick={() => setIsMobileMenuOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`${styles.sidebar} ${isMobileMenuOpen ? styles.sidebarOpen : ''}`}>
          
          <div className={styles.sidebarHeader}>
            <Link href="/dashboard" className={styles.logoLink}>
              <div className={styles.logoBadge}>L</div>
              <span className={styles.logoText}>LearnIt</span>
              {isPro && <span className={styles.proChip}>PRO</span>}
            </Link>
            <button className={styles.closeButton} onClick={() => setIsMobileMenuOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <nav className={styles.nav}>
            <div className={styles.navSectionLabel}>NAVIGATION</div>
            <ul className={styles.navList}>
              <li>
                <Link href="/dashboard" className={`${styles.navLink} ${pathname === '/dashboard' ? styles.navLinkActive : ''}`}>
                  <LayoutDashboard size={19} />
                  <span>My Dashboard</span>
                </Link>
              </li>
              <li>
                <Link href="/courses" className={`${styles.navLink} ${pathname.startsWith('/courses') ? styles.navLinkActive : ''}`}>
                  <Compass size={19} />
                  <span>Explore Courses</span>
                </Link>
              </li>
              <li>
                <Link href={`/profile/${session.userId}`} className={`${styles.navLink} ${pathname.startsWith('/profile') ? styles.navLinkActive : ''}`}>
                  <User size={19} />
                  <span>My Profile</span>
                </Link>
              </li>
              <li>
                <Link href="/pro" className={`${styles.navLink} ${pathname === '/pro' ? styles.navLinkActive : ''}`}>
                  <Zap size={19} className={isPro ? styles.proIconActive : styles.proIconUpgrade} /> 
                  <span>{isPro ? 'Manage Pro' : 'LearnIt Pro'}</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.sidebarFooter}>
            <div className={styles.toggleRow}>
              <ThemeToggle />
              <LanguageSwitcher />
            </div>

            <Link href="/dashboard/settings" className={styles.settingsLink}>
              <Settings size={18} />
              <span>Settings</span>
            </Link>

            <form action={logout}>
              <button type="submit" className={styles.logoutButton}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </form>
          </div>
        </aside>

        <main className={styles.main}>
          {children}
        </main>
      </div>
    );
  }

  return (
    <>
      <header className={styles.publicHeader}>
        <Link href="/" className={styles.logoLink}>
          <div className={styles.logoBadge}>L</div>
          <span className={styles.logoText}>LearnIt</span>
        </Link>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <Link href="/courses" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Courses</Link>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>
      {children}
    </>
  );
}
