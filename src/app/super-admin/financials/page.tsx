import { prisma } from '@/lib/prisma';
import { refundTransaction, settleLedger } from '@/actions/superadmin';
import { Wallet, Undo2, CheckCircle, Clock } from 'lucide-react';

export default async function FinancialsPage() {
  const transactions = await prisma.transaction.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: true,
      course: true,
    }
  });

  const affiliates = await prisma.affiliate.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const ledgers = await prisma.ledger.findMany({
    where: { status: 'PENDING' },
    include: {
      instructor: true,
      affiliate: true,
      transaction: true
    },
    orderBy: { createdAt: 'asc' }
  });

  const totalRevenue = transactions.filter(t => t.status === 'COMPLETED').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.03em' }}>Ledger & Financials</h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Full payment control and commission payouts.</p>
      </header>

      {/* Revenue Card */}
      <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(52, 211, 153, 0.05))', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '16px', padding: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1.5rem', borderRadius: '16px' }}>
          <Wallet size={32} color="#34d399" />
        </div>
        <div>
          <div style={{ color: '#a1a1aa', fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Platform Revenue</div>
          <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#fff', textShadow: '0 0 20px rgba(16,185,129,0.5)' }}>
            ${totalRevenue.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Transaction Log */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Clock size={20} color="#a1a1aa" /> Transaction Log
        </h2>
        
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>TX ID</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>USER</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>COURSE</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>AMOUNT</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>STATUS</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa', fontFamily: 'monospace', fontSize: '0.875rem' }}>{tx.id.slice(0,8)}</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontWeight: 500 }}>{tx.user?.email || 'Unknown'}</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7' }}>{tx.course?.title || 'Unknown'}</td>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 700 }}>${tx.amount.toFixed(2)}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                      background: tx.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: tx.status === 'COMPLETED' ? '#6ee7b7' : '#fca5a5'
                    }}>
                      {tx.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    {tx.status === 'COMPLETED' && (
                      <form action={async () => { 'use server'; await refundTransaction(tx.id); }}>
                        <button type="submit" style={{ 
                          background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', 
                          padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                        }}>
                          <Undo2 size={16} /> Refund
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: '#a1a1aa' }}>NO TRANSACTIONS FOUND</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pending Ledger Payouts */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Wallet size={20} color="#a1a1aa" /> Pending Payouts (Ledger)
        </h2>
        
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>LEDGER ID</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>PAYEE</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ROLE</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>AMOUNT</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {ledgers.map(ledger => (
                <tr key={ledger.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa', fontFamily: 'monospace', fontSize: '0.875rem' }}>{ledger.id.slice(0,8)}</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontWeight: 500 }}>
                    {ledger.instructorId ? ledger.instructor?.email : ledger.affiliate?.email}
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                      background: ledger.instructorId ? 'rgba(168, 85, 247, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                      color: ledger.instructorId ? '#c084fc' : '#60a5fa'
                    }}>
                      {ledger.instructorId ? 'INSTRUCTOR' : 'AFFILIATE'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 700 }}>${ledger.amount.toFixed(2)}</td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <form action={async () => { 'use server'; await settleLedger(ledger.id); }}>
                      <button type="submit" style={{ 
                        background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', 
                        padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                      }}>
                        <CheckCircle size={16} /> Settle Payout
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {ledgers.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: '#a1a1aa' }}>NO PENDING PAYOUTS</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
