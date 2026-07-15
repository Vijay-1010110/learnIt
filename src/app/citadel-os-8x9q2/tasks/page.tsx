import { prisma } from '@/lib/prisma';
import { createAdminTask, updateAdminTaskStatus } from '@/actions/superadmin';
import { CheckSquare, Plus, Clock, CheckCircle } from 'lucide-react';

export default async function AdminTasksPage() {
  const tasks = await prisma.adminTask.findMany({
    include: { assignedTo: true },
    orderBy: { createdAt: 'desc' }
  });

  const instructors = await prisma.instructor.findMany();

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.03em' }}>Admin Tasks</h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Assign directives to Admin Nodes.</p>
      </header>

      {/* Create Task Form */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
            <Plus size={20} color="#60a5fa" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>New Directive</h2>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '2rem' }}>
          <form action={createAdminTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#a1a1aa', fontSize: '0.875rem' }}>TITLE</label>
              <input type="text" name="title" required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#a1a1aa', fontSize: '0.875rem' }}>DESCRIPTION</label>
              <textarea name="description" rows={3} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#a1a1aa', fontSize: '0.875rem' }}>ASSIGN NODE</label>
              <select name="assignedToId" required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}>
                {instructors.map(inst => (
                  <option key={inst.id} value={inst.id}>{inst.email} ({inst.name || 'Unknown'})</option>
                ))}
              </select>
            </div>
            <button type="submit" style={{ 
              background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff', border: 'none', 
              padding: '1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, marginTop: '1rem',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem'
            }}>
              <CheckSquare size={18} /> Transmit Directive
            </button>
          </form>
        </div>
      </section>

      {/* Task List */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
            <CheckSquare size={20} color="#c084fc" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>Active Directives</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tasks.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#a1a1aa', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              No active directives.
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{task.title}</h3>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                      background: task.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.2)' : task.status === 'IN_PROGRESS' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      color: task.status === 'COMPLETED' ? '#6ee7b7' : task.status === 'IN_PROGRESS' ? '#93c5fd' : '#fcd34d'
                    }}>
                      {task.status}
                    </span>
                  </div>
                  <p style={{ color: '#a1a1aa', margin: '0 0 1rem 0' }}>{task.description}</p>
                  <div style={{ fontSize: '0.875rem', color: '#71717a' }}>
                    <strong>Node:</strong> {task.assignedTo.email} | <strong>Issued:</strong> {task.createdAt.toLocaleDateString()}
                  </div>
                </div>
                
                {task.status !== 'COMPLETED' && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {task.status === 'PENDING' && (
                      <form action={async () => { 'use server'; await updateAdminTaskStatus(task.id, 'IN_PROGRESS'); }}>
                        <button type="submit" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Clock size={16} /> Mark In Progress
                        </button>
                      </form>
                    )}
                    <form action={async () => { 'use server'; await updateAdminTaskStatus(task.id, 'COMPLETED'); }}>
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
      </section>
    </div>
  );
}
