import { getUserSession } from '@/lib/auth';
import { createSubscriptionSession } from '@/actions/subscription';
import { CheckCircle, Zap, Globe, Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

export default async function ProSalesPage() {
  const session = await getUserSession();
  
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem 2rem', animation: 'fadeInDown 0.4s ease' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '4rem' }}>
        <div style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
          background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)', 
          padding: '0.4rem 1rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 800, 
          marginBottom: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.3)' 
        }}>
          <Zap size={16} /> LEARNIT PRO MEMBERSHIP
        </div>

        <h1 style={{ fontSize: '3.75rem', fontWeight: 900, margin: '0 0 1rem 0', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          Master everything with <span className="gradient-text-amber">Unlimited Access</span>.
        </h1>

        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6', fontWeight: 400 }}>
          Stop purchasing courses individually. Unlock lifetime access to every 2D & 3D visual sandbox, step-by-step math challenge, and interactive STEM lesson.
        </p>
      </div>

      {/* Grid Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', maxWidth: '1000px', width: '100%' }}>
        
        {/* Features List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>What's Included in Pro</h2>
          
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Globe size={24} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 800 }}>Unlimited Course Access</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>Instantly unlock every present and future course catalog release with zero restrictions.</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Cpu size={24} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 800 }}>High-Performance 3D Engine</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>Get uncapped computation speeds in 3D physics and dynamic math graphing sandboxes.</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Sparkles size={24} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 800 }}>Verified Mastery Badges</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>Earn shareable completion badges and track your progress on your global user profile.</p>
            </div>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="card" style={{ 
          padding: '2.5rem', border: '1px solid rgba(245, 158, 11, 0.4)', 
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(239, 68, 68, 0.05) 100%)',
          height: 'fit-content', boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-amber)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
            <ShieldCheck size={16} /> All-Inclusive Plan
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '3.5rem', fontWeight: 900 }}>$15</span>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>/ month</span>
          </div>

          {isPro ? (
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-green)', borderRadius: '12px', textAlign: 'center', fontWeight: 800 }}>
              You have an active Pro Subscription!
            </div>
          ) : (
            <form action={createSubscriptionSession}>
              <button className="btn btn-amber" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}>
                {isMockMode ? 'Simulate Pro Upgrade' : 'Subscribe Now'}
              </button>
            </form>
          )}

          <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1.5rem', marginBottom: 0 }}>
            Cancel anytime with one click. No hidden contracts.
          </p>
        </div>

      </div>
    </div>
  );
}
