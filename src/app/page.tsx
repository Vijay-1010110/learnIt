import Link from 'next/link';
import { getUserSession } from '@/lib/auth';
import { Sparkles, Compass, ShieldCheck, Zap, Layers, ArrowRight, Activity, Brain } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/i18n/LanguageSwitcher';

export default async function Home() {
  const session = await getUserSession();
  
  let ctaLink = '/login';
  let ctaText = 'Get Started for Free';

  if (session) {
    if (session.role === 'STUDENT') {
      ctaLink = '/dashboard';
      ctaText = 'Go to Dashboard';
    } else {
      ctaLink = '/admin';
      ctaText = 'Go to Admin Portal';
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ 
        position: 'sticky', top: 0, zIndex: 50, 
        backdropFilter: 'var(--glass-backdrop)', WebkitBackdropFilter: 'var(--glass-backdrop)',
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border-color)',
        padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
      }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900 }}>L</div>
          <span style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>LearnIt</span>
        </Link>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <Link href="/courses" style={{ color: 'var(--text-secondary)', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}>Courses</Link>
          <LanguageSwitcher />
          <ThemeToggle />
          {session ? (
            <Link href={ctaLink} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
              {ctaText}
            </Link>
          ) : (
            <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ 
        position: 'relative', overflow: 'hidden', padding: '6rem 2rem 5rem 2rem', textAlign: 'center',
        background: 'radial-gradient(circle at 50% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 60%)'
      }}>
        <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 10 }}>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '0.4rem 1rem', borderRadius: '9999px', marginBottom: '2rem' }}>
            <Sparkles size={16} style={{ color: '#38bdf8' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Interactive STEM Learning Reinvented</span>
          </div>

          <h1 style={{ fontSize: '3.75rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Master math & physics with <span className="gradient-text">visual sandboxes</span>.
          </h1>

          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem auto', fontWeight: 400 }}>
            Don't just memorize formulas. Touch, tweak, and visualize equations in real-time through bite-sized interactive challenges.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={ctaLink} className="btn btn-primary" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
              {ctaText} <ArrowRight size={18} />
            </Link>
            <Link href="/courses" className="btn btn-secondary" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
              <Compass size={18} /> Explore Catalog
            </Link>
          </div>

          {/* Quick Stats Grid */}
          <div style={{ 
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', 
            marginTop: '5rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', 
            borderRadius: '20px', padding: '2rem', backdropFilter: 'var(--glass-backdrop)'
          }}>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--accent-blue)' }}>100%</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Interactive & Hands-on</div>
            </div>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--primary-color)' }}>2D & 3D</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Real-time Graph Engine</div>
            </div>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--accent-green)' }}>0</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Boring Passive Videos</div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 2rem', background: 'rgba(15, 23, 42, 0.02)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>Why LearnIt Works</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Engineered around human cognitive learning patterns and curiosity.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366f1' }}>
                <Activity size={26} />
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Interactive Sandboxes</h3>
              <p>Drag weights, modify coefficients, and manipulate graphs directly. Watch how math responds instantly in 2D & 3D space.</p>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}>
                <Zap size={26} />
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Bite-Sized Challenges</h3>
              <p>Lessons are split into micro-interactive steps so you never get overwhelmed by lengthy, dense textbook chapters.</p>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <Brain size={26} />
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Intuition First</h3>
              <p>Build physical mental models before diving into symbolic algebra. Understand <i>why</i> a formula works before applying it.</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <footer style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', padding: '3rem 2rem', textAlign: 'center', background: 'var(--bg-card)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontWeight: 800, color: 'var(--text-primary)' }}>LearnIt</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>— Interactive STEM Education Platform</span>
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} LearnIt. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
