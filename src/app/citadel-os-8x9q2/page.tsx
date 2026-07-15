import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Users, Shield, Wallet, Clock } from 'lucide-react';

export default async function SuperAdminDashboard() {
  const usersCount = await prisma.user.count();
  const instructorsCount = await prisma.instructor.count();
  const transactions = await prisma.transaction.findMany();
  const totalRevenue = transactions.filter(t => t.status === 'COMPLETED').reduce((acc, t) => acc + t.amount, 0);
  
  const auditLogs = await prisma.securityAuditLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.03em' }}>System Overview</h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Real-time telemetry and security status.</p>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        
        {/* Stat Card 1 */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1.5rem', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '12px' }}>
            <Users size={24} color="#818cf8" />
          </div>
          <div>
            <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>TOTAL USERS</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{usersCount}</div>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1.5rem', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '1rem', borderRadius: '12px' }}>
            <Shield size={24} color="#c084fc" />
          </div>
          <div>
            <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>ADMIN NODES</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{instructorsCount}</div>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1.5rem', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '12px' }}>
            <Wallet size={24} color="#34d399" />
          </div>
          <div>
            <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>NET REVENUE</div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>${totalRevenue.toFixed(2)}</div>
          </div>
        </div>

      </div>

      {/* Audit Log Table */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} color="#a1a1aa" /> Recent Security Events
          </h2>
        </div>
        
        {auditLogs.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#a1a1aa' }}>
            No anomalous activity detected on the network.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>TIMESTAMP</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>TARGET ID</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map(log => (
                <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontSize: '0.875rem' }}>{log.createdAt.toLocaleString()}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '9999px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600,
                      background: log.action.includes('BLOCK') ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: log.action.includes('BLOCK') ? '#fca5a5' : '#6ee7b7'
                    }}>
                      {log.action}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa', fontFamily: 'monospace', fontSize: '0.875rem' }}>{log.targetId || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
