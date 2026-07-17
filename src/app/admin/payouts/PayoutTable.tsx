'use client';
import { useState } from 'react';
import { markLedgerPaid } from '@/actions/admin';

export default function PayoutTable({ ledgers }: { ledgers: any[] }) {
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const handlePayout = async (ledgerId: string) => {
    setLoading(prev => ({ ...prev, [ledgerId]: true }));
    try {
      await markLedgerPaid(ledgerId);
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(prev => ({ ...prev, [ledgerId]: false }));
    }
  };

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>INSTRUCTOR</th>
            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>COURSE</th>
            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>AMOUNT</th>
            <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>STATUS</th>
            <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {ledgers.map(ledger => (
            <tr key={ledger.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '1rem 1.5rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                {ledger.instructor?.user?.name || ledger.instructor?.user?.email || 'Unknown'}
              </td>
              <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>
                {ledger.transaction?.course?.title || 'Unknown Course'}
              </td>
              <td style={{ padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                ${ledger.amount.toFixed(2)}
              </td>
              <td style={{ padding: '1rem 1.5rem' }}>
                <span style={{ 
                  padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                  background: ledger.status === 'PAID' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                  color: ledger.status === 'PAID' ? '#10b981' : '#f59e0b'
                }}>
                  {ledger.status}
                </span>
              </td>
              <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                {ledger.status === 'PENDING' && (
                  <button 
                    onClick={() => handlePayout(ledger.id)}
                    disabled={loading[ledger.id]}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  >
                    {loading[ledger.id] ? 'Processing...' : 'Mark as Paid'}
                  </button>
                )}
              </td>
            </tr>
          ))}
          {ledgers.length === 0 && (
            <tr>
              <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No instructor ledgers found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
