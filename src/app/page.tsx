import Link from 'next/link';
import { getUserSession } from '@/lib/auth';

export default async function Home() {
  const session = await getUserSession();
  
  let ctaLink = '/login';
  let ctaText = 'Get Started for Free';

  if (session) {
    if (session.role === 'STUDENT') {
      ctaLink = '/dashboard';
      ctaText = 'Go to Dashboard \u2192';
    } else {
      ctaLink = '/admin';
      ctaText = 'Go to Admin Portal \u2192';
    }
  }

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #f7f9fb 0%, #e2e8f0 100%)', 
        padding: '6rem 2rem', 
        textAlign: 'center',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', letterSpacing: '-1px', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            Master concepts in <span style={{ color: 'var(--accent-blue)' }}>minutes</span>.
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', fontWeight: 500 }}>
            Learn math, science, and computer science through interactive, bite-sized sandboxes rather than boring videos.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href={ctaLink} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              {ctaText}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>Why learn with us?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📐</div>
            <h3 style={{ marginBottom: '1rem' }}>Interactive Sandboxes</h3>
            <p>Don't just read about equations. Play with 2D and 3D graphs in real-time to truly internalize the physics.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡️</div>
            <h3 style={{ marginBottom: '1rem' }}>Bite-Sized Lessons</h3>
            <p>Our curriculum is broken down into small, digestible challenges that keep you engaged and moving forward.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧠</div>
            <h3 style={{ marginBottom: '1rem' }}>Learn by Doing</h3>
            <p>Active problem solving builds neural pathways much faster than passively watching lectures.</p>
          </div>

        </div>
      </section>
    </div>
  );
}
