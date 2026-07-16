'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/actions/auth';
import styles from './GlobalShell.module.css';
import { LayoutDashboard, Compass, LogOut, Settings, User, Zap, Menu, X } from 'lucide-react';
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

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);
  
  // Hide shell on immersive or independent routes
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
          <div className={styles.logo}>
            LearnIt {isPro && <span style={{ fontSize: '0.7rem', verticalAlign: 'top', background: 'linear-gradient(90deg, #f59e0b, #ef4444)', padding: '0.1rem 0.4rem', borderRadius: '4px', color: '#fff', marginLeft: '0.25rem', letterSpacing: '1px' }}>PRO</span>}
          </div>
          <button className={styles.menuButton} onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Backdrop */}
        {isMobileMenuOpen && (
          <div className={styles.mobileBackdrop} onClick={() => setIsMobileMenuOpen(false)} />
        )}

        <aside className={`${styles.sidebar} ${isMobileMenuOpen ? styles.sidebarOpen : ''}`}>
          
          <div className={styles.mobileCloseContainer}>
            <div className={styles.logo}>
              LearnIt {isPro && <span style={{ fontSize: '0.7rem', verticalAlign: 'top', background: 'linear-gradient(90deg, #f59e0b, #ef4444)', padding: '0.1rem 0.4rem', borderRadius: '4px', color: '#fff', marginLeft: '0.25rem', letterSpacing: '1px' }}>PRO</span>}
            </div>
            <button className={styles.closeButton} onClick={() => setIsMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>

          <div className={styles.desktopLogo}>
            <div className={styles.logo}>
              LearnIt {isPro && <span style={{ fontSize: '0.7rem', verticalAlign: 'top', background: 'linear-gradient(90deg, #f59e0b, #ef4444)', padding: '0.1rem 0.4rem', borderRadius: '4px', color: '#fff', marginLeft: '0.25rem', letterSpacing: '1px' }}>PRO</span>}
            </div>
          </div>
          
          <nav className={styles.nav}>
            <ul>
              <li>
                <Link href="/dashboard" className={`${styles.navLink} ${pathname === '/dashboard' ? styles.navLinkActive : ''}`}>
                  <LayoutDashboard size={20} /> My Dashboard
                </Link>
              </li>
              <li>
                <Link href="/courses" className={`${styles.navLink} ${pathname.startsWith('/courses') ? styles.navLinkActive : ''}`}>
                  <Compass size={20} /> Explore Courses
                </Link>
              </li>
              <li>
                <Link href={`/profile/${session.userId}`} className={`${styles.navLink} ${pathname.startsWith('/profile') ? styles.navLinkActive : ''}`}>
                  <User size={20} /> My Profile
                </Link>
              </li>
              <li>
                <Link href="/pro" className={`${styles.navLink} ${pathname === '/pro' ? styles.navLinkActive : ''}`}>
                  <Zap size={20} style={{ color: isPro ? '#10b981' : '#f59e0b' }} /> 
                  {isPro ? 'Manage Pro' : 'LearnIt Pro'}
                </Link>
              </li>
            </ul>
          </nav>

          <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', padding: '0 0.5rem' }}>
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
            <Link href="/dashboard/settings" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, borderRadius: '8px', marginBottom: '0.5rem' }}>
              <Settings size={18} />
              <span>Settings</span>
            </Link>
            <form action={logout}>
              <button type="submit" style={{ 
                width: '100%', padding: '0.75rem', background: 'transparent', color: '#ef4444', 
                border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', cursor: 'pointer', 
                fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
              }}>
                <LogOut size={18} /> Logout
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
      <header style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eaeaea', background: 'var(--bg-card)' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.5rem' }}>LearnIt</Link>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/courses" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Courses</Link>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>
      {children}
    </>
  );
}
