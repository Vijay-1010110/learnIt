import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default async function CheckoutSuccessPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ background: 'var(--bg-card)', padding: '4rem 2rem', borderRadius: '16px', border: '1px solid var(--border-color)', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
        <CheckCircle size={64} style={{ color: '#10b981', margin: '0 auto 1.5rem auto' }} />
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Payment Successful!</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Welcome aboard. The course has been unlocked and added to your dashboard. Let's get learning!
        </p>
        <Link href={`/courses/${courseId}`} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', display: 'inline-block', textDecoration: 'none' }}>
          Enter Course &rarr;
        </Link>
      </div>
    </div>
  );
}
