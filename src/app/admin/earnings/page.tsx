import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import styles from '../admin.module.css';
import { Wallet, Clock } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function InstructorEarningsPage() {
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') redirect('/admin/login');

  const ledgers = await prisma.ledger.findMany({
    where: { instructorId: session.userId },
    include: { transaction: { include: { course: true } } },
    orderBy: { createdAt: 'desc' }
  });

  const totalEarned = ledgers.filter(l => l.status === 'PAID').reduce((acc, l) => acc + l.amount, 0);
  const pendingEarned = ledgers.filter(l => l.status === 'PENDING').reduce((acc, l) => acc + l.amount, 0);

  return (
    <div>
      <h1 className={styles.pageTitle}>Earnings & Commission</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Track your revenue splits from course sales.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Wallet size={24} color="#10b981" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>PAID EARNINGS</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>${totalEarned.toFixed(2)}</div>
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Clock size={24} color="#f59e0b" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>PENDING PAYOUTS</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>${pendingEarned.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Ledger History</h2>
      
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>COURSE</th>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>AMOUNT</th>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>STATUS</th>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>DATE</th>
            </tr>
          </thead>
          <tbody>
            {ledgers.map(ledger => (
              <tr key={ledger.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                  {ledger.transaction?.course?.title || 'Unknown Course'}
                </td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  ${ledger.amount.toFixed(2)}
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                    background: ledger.status === 'PAID' ? 'rgba(16, 185, 129, 0.1)' : ledger.status === 'PENDING' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: ledger.status === 'PAID' ? '#10b981' : ledger.status === 'PENDING' ? '#f59e0b' : '#ef4444'
                  }}>
                    {ledger.status}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>
                  {ledger.createdAt.toLocaleDateString()}
                </td>
              </tr>
            ))}
            {ledgers.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No earnings history found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
