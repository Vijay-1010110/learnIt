import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createChapter, pushCourseToPublic, saveAdminNotes, saveTodoList, saveCourseMetadata } from '@/actions/admin';

export default async function AdminCourseDetailsPage({ 
  params,
  searchParams
}: { 
  params: Promise<{ courseId: string }>,
  searchParams: Promise<{ tab?: string }>
}) {
  const { courseId } = await params;
  const { tab } = await searchParams;
  const currentTab = tab || 'content';

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: { _count: { select: { lessons: true } } }
      },
      logs: {
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } } }
      }
    }
  });

  if (!course) notFound();

  // Bind server actions
  const createChapterAction = createChapter.bind(null, course.id);
  const pushCourseAction = pushCourseToPublic.bind(null, course.id);
  const saveNotesAction = saveAdminNotes.bind(null, course.id);
  const saveTodoAction = saveTodoList.bind(null, course.id);
  const saveMetadataAction = saveCourseMetadata.bind(null, course.id);

  // Safely parse JSON todo array
  let todos = [];
  try {
    todos = JSON.parse(course.todoList);
    if (!Array.isArray(todos)) todos = [];
  } catch (e) {
    todos = [];
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Link href="/admin/courses" style={{ color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Back to Courses</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <h1 style={{ fontSize: '2rem', margin: 0 }}>{course.title}</h1>
            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 600, background: course.status === 'PUBLISHED' ? '#dcfce7' : course.status === 'IN_REVIEW' ? '#fef08a' : '#e2e8f0', color: course.status === 'PUBLISHED' ? '#166534' : course.status === 'IN_REVIEW' ? '#854d0e' : '#475569' }}>
              {course.status}
            </span>
          </div>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{course.description}</p>
        </div>
        
        {course.status === 'DRAFT' && (
          <form action={pushCourseAction}>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontWeight: 600 }}>
              Push to Public &uarr;
            </button>
          </form>
        )}
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '2rem', display: 'flex', gap: '2rem', overflowX: 'auto' }}>
        <Link href="?tab=content" style={{ paddingBottom: '1rem', fontWeight: 600, color: currentTab === 'content' ? 'var(--accent-blue)' : 'var(--text-secondary)', borderBottom: currentTab === 'content' ? '2px solid var(--accent-blue)' : 'none', textDecoration: 'none' }}>Curriculum Builder</Link>
        <Link href="?tab=todo" style={{ paddingBottom: '1rem', fontWeight: 600, color: currentTab === 'todo' ? 'var(--accent-blue)' : 'var(--text-secondary)', borderBottom: currentTab === 'todo' ? '2px solid var(--accent-blue)' : 'none', textDecoration: 'none' }}>To-Do Tracker</Link>
        <Link href="?tab=metadata" style={{ paddingBottom: '1rem', fontWeight: 600, color: currentTab === 'metadata' ? 'var(--accent-blue)' : 'var(--text-secondary)', borderBottom: currentTab === 'metadata' ? '2px solid var(--accent-blue)' : 'none', textDecoration: 'none' }}>Metadata</Link>
        <Link href="?tab=notes" style={{ paddingBottom: '1rem', fontWeight: 600, color: currentTab === 'notes' ? 'var(--accent-blue)' : 'var(--text-secondary)', borderBottom: currentTab === 'notes' ? '2px solid var(--accent-blue)' : 'none', textDecoration: 'none' }}>Admin Notes</Link>
        <Link href="?tab=logs" style={{ paddingBottom: '1rem', fontWeight: 600, color: currentTab === 'logs' ? 'var(--accent-blue)' : 'var(--text-secondary)', borderBottom: currentTab === 'logs' ? '2px solid var(--accent-blue)' : 'none', textDecoration: 'none' }}>Activity Log</Link>
      </div>

      {/* Tab Panels */}
      
      {currentTab === 'content' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {course.chapters.map(chapter => (
              <Link key={chapter.id} href={`/admin/courses/${course.id}/chapters/${chapter.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{chapter.order}. {chapter.title}</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{chapter._count.lessons} Interactive Slides</p>
                  </div>
                  <span style={{ color: 'var(--accent-blue)', fontWeight: 500 }}>Edit Slides &rarr;</span>
                </div>
              </Link>
            ))}
            {course.chapters.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No chapters yet. Create one to start building.</p>}
          </div>

          <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--text-secondary)', alignSelf: 'start' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem' }}>Add Chapter</h3>
            <form action={createChapterAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input name="title" required placeholder="Chapter Title" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
              <input name="order" type="number" defaultValue={course.chapters.length + 1} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem' }}>Add Chapter</button>
            </form>
          </div>
        </div>
      )}

      {currentTab === 'todo' && (
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ marginBottom: '1rem' }}>Course To-Do List</h2>
          <form action={saveTodoAction}>
            <textarea name="todoList" defaultValue={JSON.stringify(todos, null, 2)} rows={15} style={{ width: '100%', fontFamily: 'monospace', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Edit as JSON Array (e.g. `["Write limits lesson", "Fix UI"]`)</p>
            <textarea 
              name="todo"
              defaultValue={todos.join('\n')}
              style={{ width: '100%', height: '300px', background: 'var(--bg-color)', color: '#fff', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1rem' }}
            />
            <button type="submit" className="btn btn-primary">Save Checklist</button>
          </form>
        </div>
      )}

      {currentTab === 'metadata' && (
        <div className="card">
          <h3>Course Metadata (JSON)</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Add flexible metadata such as difficulty, tags, or estimated time. Must be valid JSON.</p>
          <form action={saveMetadataAction}>
            <textarea 
              name="metadata"
              defaultValue={course.metadata || '{\n  "difficulty": "Beginner",\n  "tags": []\n}'}
              style={{ width: '100%', height: '300px', background: 'var(--bg-color)', color: '#fff', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1rem', fontFamily: 'monospace' }}
            />
            <button type="submit" className="btn btn-primary">Save Metadata</button>
          </form>
        </div>
      )}

      {currentTab === 'notes' && (
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ marginBottom: '1rem' }}>Private Scratchpad</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Keep track of ideas, references, or reminders for this course.</p>
          <form action={saveNotesAction}>
            <textarea name="notes" defaultValue={course.adminNotes || ''} rows={15} placeholder="Jot down notes here..." style={{ width: '100%', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-color)', marginBottom: '1rem' }} />
            <button type="submit" className="btn btn-primary">Save Notes</button>
          </form>
        </div>
      )}

      {currentTab === 'logs' && (
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Activity Log</h2>
          {course.logs.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No activity recorded yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {course.logs.map(log => (
                <li key={log.id} style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <strong>{log.action}</strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--accent-blue)' }}>{log.user.name || log.user.email}</span>
                    {log.details && <span style={{ color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>- {log.details}</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

    </div>
  );
}
