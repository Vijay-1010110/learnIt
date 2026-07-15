import { prisma } from '@/lib/prisma';
import { isSuperAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { approvePublishRequest, rejectPublishRequest, approveInstructorApplication, rejectInstructorApplication } from '@/actions/admin';
import Link from 'next/link';

export default async function PublishRequestsPage() {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) {
    redirect('/admin');
  }

  const courseRequests = await prisma.publishRequest.findMany({
    where: { status: 'PENDING' },
    include: {
      course: true,
      requestedBy: true
    },
    orderBy: { createdAt: 'desc' }
  });

  const instructorApplications = await prisma.instructorApplication.findMany({
    where: { status: 'PENDING' },
    include: {
      user: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Super Admin Pipeline</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Review requests for new courses and new instructors.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Column 1: Course Publish Requests */}
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>Course Publish Requests</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {courseRequests.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px dashed var(--text-secondary)' }}>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>No pending course requests.</p>
              </div>
            )}

            {courseRequests.map(req => {
              const approveAction = approvePublishRequest.bind(null, req.id);
              const rejectAction = rejectPublishRequest.bind(null, req.id, "Rejected by Super Admin");

              return (
                <div key={req.id} style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{req.course.title}</h3>
                    <Link href={`/admin/courses/${req.courseId}`} style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>
                      View &rarr;
                    </Link>
                  </div>
                  <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Requested by <strong>{req.requestedBy.name || req.requestedBy.email}</strong>
                  </p>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <form action={rejectAction} style={{ flex: 1 }}>
                      <button type="submit" className="btn btn-secondary" style={{ width: '100%', padding: '0.5rem', color: '#b91c1c', border: '1px solid #fca5a5', background: '#fef2f2', fontSize: '0.85rem' }}>
                        Reject
                      </button>
                    </form>
                    <form action={approveAction} style={{ flex: 1 }}>
                      <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', background: '#16a34a', fontSize: '0.85rem' }}>
                        Approve
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Instructor Applications */}
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>Instructor Applications</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {instructorApplications.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px dashed var(--text-secondary)' }}>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>No pending instructor applications.</p>
              </div>
            )}

            {instructorApplications.map(app => {
              const approveAction = approveInstructorApplication.bind(null, app.id);
              const rejectAction = rejectInstructorApplication.bind(null, app.id);

              return (
                <div key={app.id} style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--text-secondary)' }}>
                  <div style={{ marginBottom: '0.25rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{app.user.name || app.user.email}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{app.user.email}</span>
                  </div>
                  
                  <div style={{ margin: '1rem 0', padding: '0.75rem', background: 'var(--bg-color)', borderRadius: '8px', fontSize: '0.9rem', fontStyle: 'italic', borderLeft: '3px solid var(--accent-blue)' }}>
                    &quot;{app.reason}&quot;
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <form action={rejectAction} style={{ flex: 1 }}>
                      <button type="submit" className="btn btn-secondary" style={{ width: '100%', padding: '0.5rem', color: '#b91c1c', border: '1px solid #fca5a5', background: '#fef2f2', fontSize: '0.85rem' }}>
                        Deny
                      </button>
                    </form>
                    <form action={approveAction} style={{ flex: 1 }}>
                      <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', background: '#8b5cf6', fontSize: '0.85rem' }}>
                        Provision Account
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
