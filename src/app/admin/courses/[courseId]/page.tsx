import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createChapter, pushCourseToPublic } from '@/actions/admin';

export default async function AdminCourseDetailsPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: { _count: { select: { lessons: true } } }
      }
    }
  });

  if (!course) notFound();

  // We need to bind the courseId to the server action
  const createChapterAction = createChapter.bind(null, course.id);
  const pushCourseAction = pushCourseToPublic.bind(null, course.id);

  return (
    <div>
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
        {course.status === 'IN_REVIEW' && (
          <button disabled className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem', fontWeight: 600, opacity: 0.7, cursor: 'not-allowed' }}>
            Pending Review
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        
        {/* Chapters List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Curriculum (Chapters)</h2>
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
          {course.chapters.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No chapters yet. Create one to start building the curriculum.</p>}
        </div>

        {/* Create Chapter Form */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--text-secondary)', alignSelf: 'start' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem' }}>Add Chapter</h3>
          <form action={createChapterAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Chapter Title</label>
              <input name="title" required placeholder="e.g. Kinematics" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Sequence Order</label>
              <input name="order" type="number" defaultValue={course.chapters.length + 1} required style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Add Chapter</button>
          </form>
        </div>

      </div>
    </div>
  );
}
