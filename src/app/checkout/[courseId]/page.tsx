import { prisma } from '@/lib/prisma';
import { notFound, redirect } from 'next/navigation';
import { getUserSession } from '@/lib/auth';
import { createCheckoutSession } from '@/actions/payment';
import Link from 'next/link';
import { CreditCard, ShieldCheck, Lock } from 'lucide-react';
import { stripe } from '@/lib/stripe';

export default async function CheckoutPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const session = await getUserSession();
  
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course || course.pricingType !== 'PAID') {
    notFound();
  }

  const isMockMode = !stripe;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', width: '100%', display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>
        
        {/* Left Side: Order Summary */}
        <div>
          <Link href={`/courses/${courseId}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none', display: 'inline-block', marginBottom: '2rem' }}>&larr; Back to Course</Link>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Checkout</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>You are about to purchase lifetime access to this course.</p>
          
          <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>{course.title}</h2>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 1rem 0' }}>{course.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontWeight: 600 }}>
              <ShieldCheck size={18} /> Satisfaction Guaranteed
            </div>
          </div>
        </div>

        {/* Right Side: Payment Form (or Mock Button) */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', height: 'fit-content' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Original Price:</span>
            <span>${course.price.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            <span>Taxes (Estimated):</span>
            <span>$0.00</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 700, borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <span>Total:</span>
            <span>${course.price.toFixed(2)}</span>
          </div>

          <form action={createCheckoutSession.bind(null, courseId)}>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
            >
              <CreditCard size={20} /> 
              {isMockMode ? 'Simulate Payment (Test Mode)' : 'Pay securely with Stripe'}
            </button>
          </form>

          {isMockMode && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px dashed #fecaca', borderRadius: '8px', fontSize: '0.85rem', textAlign: 'center' }}>
              <strong>Stripe Key Missing!</strong><br />
              Clicking the button above will instantly bypass Stripe and create the Ledger & Enrollment locally so you can test the flow.
            </div>
          )}

          <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <Lock size={14} /> Secure 256-bit encryption
          </div>
        </div>

      </div>
    </div>
  );
}
