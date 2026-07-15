import { prisma } from '@/lib/prisma';
import { toggleUserBlock } from '@/actions/superadmin';
import { Shield, Users, Lock, Unlock } from 'lucide-react';

export default async function UsersDBPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const instructors = await prisma.instructor.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.03em' }}>Node & User Database</h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Manage access control for all entities.</p>
      </header>

      {/* Standard Users Section */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
            <Users size={20} color="#818cf8" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>Standard Users</h2>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ID</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>EMAIL</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>STATUS</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa', fontFamily: 'monospace', fontSize: '0.875rem' }}>{u.id.slice(0,8)}...</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontWeight: 500 }}>{u.email}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                      background: u.isBlocked ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: u.isBlocked ? '#fca5a5' : '#6ee7b7'
                    }}>
                      {u.isBlocked ? 'BLOCKED' : 'ACTIVE'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <form action={async () => {
                      'use server';
                      await toggleUserBlock(u.id, u.isBlocked, false);
                    }}>
                      <button type="submit" style={{ 
                        background: u.isBlocked ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                        color: u.isBlocked ? '#10b981' : '#ef4444', 
                        border: `1px solid ${u.isBlocked ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`, 
                        padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                      }}>
                        {u.isBlocked ? <Unlock size={16} /> : <Lock size={16} />}
                        {u.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admin Nodes Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
            <Shield size={20} color="#c084fc" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>Admin Nodes (Instructors)</h2>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ID</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>EMAIL</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>STATUS</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {instructors.map(i => (
                <tr key={i.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa', fontFamily: 'monospace', fontSize: '0.875rem' }}>{i.id.slice(0,8)}...</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontWeight: 500 }}>{i.email}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                      background: i.isBlocked ? 'rgba(239, 68, 68, 0.2)' : 'rgba(168, 85, 247, 0.2)',
                      color: i.isBlocked ? '#fca5a5' : '#c084fc'
                    }}>
                      {i.isBlocked ? 'BLOCKED' : 'ACTIVE'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <form action={async () => {
                      'use server';
                      await toggleUserBlock(i.id, i.isBlocked, true);
                    }}>
                      <button type="submit" style={{ 
                        background: i.isBlocked ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                        color: i.isBlocked ? '#10b981' : '#ef4444', 
                        border: `1px solid ${i.isBlocked ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`, 
                        padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                      }}>
                        {i.isBlocked ? <Unlock size={16} /> : <Lock size={16} />}
                        {i.isBlocked ? 'Unblock' : 'Revoke Node'}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
