import { prisma } from '@/lib/prisma';
import { isSuperAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { approvePublishRequest, rejectPublishRequest } from '@/actions/admin';
import Link from 'next/link';

export default async function PublishRequestsPage() {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) {
    redirect('/admin');
  }

  const requests = await prisma.publishRequest.findMany({
    where: { status: 'PENDING' },
    include: {
      course: true,
      requestedBy: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Review Requests</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Approve or reject courses requesting to be pushed to the public repository.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {requests.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px dashed var(--text-secondary)' }}>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>No pending review requests.</p>
          </div>
        )}

        {requests.map(req => {
          const approveAction = approvePublishRequest.bind(null, req.id);
          const rejectAction = rejectPublishRequest.bind(null, req.id, "Rejected by Super Admin");

          return (
            <div key={req.id} style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{req.course.title}</h3>
                  <Link href={`/admin/courses/${req.courseId}`} style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>
                    View Course &rarr;
                  </Link>
                </div>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Requested by <strong>{req.requestedBy.name || req.requestedBy.email}</strong> on {req.createdAt.toLocaleDateString()}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <form action={rejectAction}>
                  <button type="submit" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', color: '#b91c1c', border: '1px solid #fca5a5', background: '#fef2f2' }}>
                    Reject
                  </button>
                </form>
                <form action={approveAction}>
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem', background: '#16a34a' }}>
                    Approve & Publish
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
