import { prisma } from '@/lib/prisma';
import { approveCoursePublish, rejectCoursePublish } from '@/actions/superadmin';
import { Shield, CheckCircle, XCircle } from 'lucide-react';

export default async function PublishRequestsPage() {
  const requests = await prisma.publishRequest.findMany({
    where: { status: 'PENDING' },
    include: {
      course: true,
      requestedBy: true
    },
    orderBy: { createdAt: 'asc' }
  });

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.03em' }}>Publish Approvals</h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Review courses before they go live on the network.</p>
      </header>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
          <Shield size={20} color="#60a5fa" />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>Pending Requests ({requests.length})</h2>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden' }}>
        {requests.length === 0 ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#a1a1aa' }}>
            No pending publish requests. All systems clear.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>COURSE TITLE</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>NODE (AUTHOR)</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>DATE SUBMITTED</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#a1a1aa', letterSpacing: '0.05em' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 1.5rem', color: '#e4e4e7', fontWeight: 500 }}>{req.course.title}</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa' }}>{req.requestedBy.email}</td>
                  <td style={{ padding: '1rem 1.5rem', color: '#a1a1aa' }}>{req.createdAt.toLocaleDateString()}</td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <form action={async () => {
                        'use server';
                        await approveCoursePublish(req.id, req.courseId);
                      }}>
                        <button type="submit" style={{ 
                          background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', 
                          padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                        }}>
                          <CheckCircle size={16} /> Approve
                        </button>
                      </form>
                      <form action={async () => {
                        'use server';
                        await rejectCoursePublish(req.id, req.courseId);
                      }}>
                        <button type="submit" style={{ 
                          background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', 
                          padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
                          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease'
                        }}>
                          <XCircle size={16} /> Reject
                        </button>
                      </form>
                    </div>
                  </td>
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
