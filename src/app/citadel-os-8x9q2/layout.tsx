import { isSuperAdmin } from '@/lib/auth';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/actions/auth';
import { Shield, Users, Wallet, Activity, CheckSquare, LogOut, Hexagon } from 'lucide-react';

export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) {
    notFound(); // Blackhole
  }

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      background: 'radial-gradient(circle at top left, #1a0b2e, #000000)',
      color: '#fff', 
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      
      {/* Glassmorphic Sidebar */}
      <aside style={{ 
        width: '280px', 
        background: 'rgba(255, 255, 255, 0.03)', 
        borderRight: '1px solid rgba(255,255,255,0.1)', 
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex', 
        flexDirection: 'column',
        boxShadow: '4px 0 24px rgba(0,0,0,0.4)'
      }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', padding: '0.5rem', borderRadius: '12px' }}>
            <Hexagon size={28} color="#fff" />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #a1a1aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CITADEL_OS</h2>
            <span style={{ fontSize: '0.75rem', color: '#a855f7', fontWeight: 600, letterSpacing: '0.05em' }}>LEVEL 5 CLEARANCE</span>
          </div>
        </div>
        
        <nav style={{ flex: 1, padding: '1.5rem 1rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>
              <Link href="/citadel-os-8x9q2" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <Activity size={18} /> Overview
              </Link>
            </li>
            <li>
              <Link href="/citadel-os-8x9q2/requests" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <Shield size={18} /> Publish Approvals
              </Link>
            </li>
            <li>
              <Link href="/citadel-os-8x9q2/users" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <Users size={18} /> Users & Nodes
              </Link>
            </li>
            <li>
              <Link href="/citadel-os-8x9q2/roadmaps" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <Activity size={18} /> Roadmap Builder
              </Link>
            </li>
            <li>
              <Link href="/citadel-os-8x9q2/tasks" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <CheckSquare size={18} /> Admin Tasks
              </Link>
            </li>
            <li>
              <Link href="/citadel-os-8x9q2/financials" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: '#e4e4e7', textDecoration: 'none', borderRadius: '8px', transition: 'all 0.2s ease' }}>
                <Wallet size={18} /> Financials
              </Link>
            </li>
          </ul>
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <form action={logout}>
            <button type="submit" style={{ 
              width: '100%', padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', 
              border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', cursor: 'pointer', 
              fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              transition: 'all 0.2s ease'
            }}>
              <LogOut size={18} /> Terminate Session
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto', position: 'relative' }}>
        {/* Decorative background glow */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0, pointerEvents: 'none' }} />
        
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </div>
      </main>

    </div>
  );
}
