import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import styles from '../admin.module.css';
import { Landmark, Banknote, Users } from 'lucide-react';
import { redirect } from 'next/navigation';
import PayoutTable from './PayoutTable';

export default async function PayoutsDashboard() {
  const session = await getUserSession();
  
  if (!session || session.role !== 'SUPERADMIN') {
    redirect('/admin/login');
  }

  // Fetch all ledgers to compute platform revenue and instructor payouts
  const allLedgers = await prisma.ledger.findMany({
    include: {
      instructor: {
        include: { user: true }
      },
      transaction: {
        include: { course: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  const platformRevenue = allLedgers
    .filter(l => l.recipientType === 'PLATFORM')
    .reduce((acc, l) => acc + l.amount, 0);

  const pendingInstructorPayouts = allLedgers
    .filter(l => l.recipientType === 'INSTRUCTOR' && l.status === 'PENDING')
    .reduce((acc, l) => acc + l.amount, 0);

  const instructorLedgers = allLedgers.filter(l => l.recipientType === 'INSTRUCTOR');

  return (
    <div>
      <h1 className={styles.pageTitle}>Platform Payouts</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Manage platform revenue and process instructor payouts.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Landmark size={24} color="#6366f1" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>TOTAL PLATFORM REVENUE</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>${platformRevenue.toFixed(2)}</div>
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Banknote size={24} color="#ef4444" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>PENDING PAYOUTS</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>${pendingInstructorPayouts.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Users size={20} color="var(--text-secondary)" /> Instructor Ledgers
      </h2>
      
      <PayoutTable ledgers={instructorLedgers} />
    </div>
  );
}
