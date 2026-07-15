import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { createSubscriptionSession } from '@/actions/subscription';
import { CheckCircle, Zap, Globe, Cpu } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

export default async function ProSalesPage() {
  const session = await getUserSession();
  
  // If not logged in, they can still view the page but we'll redirect them if they click subscribe.
  // Actually, let's just make sure they are logged in or prompt them to log in.
  
  let isPro = false;
  if (session && session.role === 'STUDENT') {
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      include: { profile: true }
    });
    if (user?.profile?.subscriptionStatus === 'ACTIVE') {
      isPro = true;
    }
  }

  const isMockMode = !stripe;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem 2rem' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '4rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
          <Zap size={18} /> LearnIt Pro
        </div>
        <h1 style={{ fontSize: '4rem', margin: '0 0 1rem 0', letterSpacing: '-0.02em', background: 'linear-gradient(90deg, #f59e0b, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Master everything.
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
          Stop buying courses one by one. Get unlimited lifetime access to every interactive sandbox, math challenge, and physics simulation on the platform.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem', maxWidth: '1000px', width: '100%' }}>
        
        {/* Features List */}
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>What's included?</h2>
          
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '12px' }}>
                <Globe size={24} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem' }}>Unlimited Course Access</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Instantly unlock every premium course, both current and future releases.</p>
              </div>
            </li>

            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '12px' }}>
                <Cpu size={24} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem' }}>Full Sandbox Power</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Get unrestricted compute limits in the 3D Physics and Math Graphing sandboxes.</p>
              </div>
            </li>

            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', borderRadius: '12px' }}>
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem' }}>Premium Certificates</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Earn verified certificates upon course completion to showcase your skills.</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Pricing Card */}
        <div className="card" style={{ padding: '2.5rem', borderTop: '4px solid #f59e0b', height: 'fit-content' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem', color: 'var(--text-secondary)' }}>Pro Membership</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '3.5rem', fontWeight: 800 }}>$15</span>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>/ month</span>
          </div>

          {isPro ? (
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>
              You are already a Pro member!
            </div>
          ) : (
            <form action={createSubscriptionSession}>
              <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: '#f59e0b', color: '#000' }}>
                {isMockMode ? 'Simulate Pro Upgrade' : 'Subscribe Now'}
              </button>
            </form>
          )}

          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '1.5rem', marginBottom: 0 }}>
            Cancel anytime. No hidden fees.
          </p>
        </div>

      </div>
    </div>
  );
}
