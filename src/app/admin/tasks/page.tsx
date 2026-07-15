import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { updateMyTaskStatus } from '@/actions/admin';
import styles from '../admin.module.css';
import { CheckCircle, Clock } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function InstructorTasksPage() {
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') redirect('/admin/login');

  const tasks = await prisma.adminTask.findMany({
    where: { assignedToId: session.userId },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <h1 className={styles.pageTitle}>My Directives</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Tasks assigned to you by the Citadel OS.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {tasks.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)', background: 'var(--bg-card)', borderRadius: '12px', border: '1px dashed var(--border-color)' }}>
            No active directives. You are clear.
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>{task.title}</h3>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                    background: task.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.1)' : task.status === 'IN_PROGRESS' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: task.status === 'COMPLETED' ? '#10b981' : task.status === 'IN_PROGRESS' ? '#3b82f6' : '#f59e0b'
                  }}>
                    {task.status}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 1rem 0' }}>{task.description}</p>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <strong>Issued:</strong> {task.createdAt.toLocaleDateString()}
                </div>
              </div>
              
              {task.status !== 'COMPLETED' && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {task.status === 'PENDING' && (
                    <form action={async () => { 'use server'; await updateMyTaskStatus(task.id, 'IN_PROGRESS'); }}>
                      <button type="submit" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={16} /> Mark In Progress
                      </button>
                    </form>
                  )}
                  <form action={async () => { 'use server'; await updateMyTaskStatus(task.id, 'COMPLETED'); }}>
                    <button type="submit" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle size={16} /> Mark Complete
                    </button>
                  </form>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
