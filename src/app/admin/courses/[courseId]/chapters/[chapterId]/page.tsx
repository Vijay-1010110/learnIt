import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createLesson } from '@/actions/admin';

export default async function AdminChapterDetailsPage({ params }: { params: Promise<{ courseId: string, chapterId: string }> }) {
  const { courseId, chapterId } = await params;

  const chapter = await prisma.chapter.findUnique({
    where: { id: chapterId },
    include: {
      course: true,
      lessons: {
        orderBy: { order: 'asc' }
      }
    }
  });

  if (!chapter) notFound();

  // Bind parameters to the server action
  const createLessonAction = createLesson.bind(null, chapter.id, courseId);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <Link href={`/admin/courses/${courseId}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
          &larr; Back to {chapter.course.title}
        </Link>
        <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>{chapter.title}</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Manage the interactive slides for this chapter.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        
        {/* Lessons (Slides) List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>Slides (Lessons)</h2>
          {chapter.lessons.map(lesson => (
            <Link key={lesson.id} href={`/admin/courses/${courseId}/chapters/${chapter.id}/lessons/${lesson.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>Slide {lesson.order}: {lesson.title}</h3>
                </div>
                <span style={{ color: 'var(--accent-blue)', fontWeight: 500 }}>Open Configurator &rarr;</span>
              </div>
            </Link>
          ))}
          {chapter.lessons.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No slides yet. Add one to start building the interactive experience.</p>}
        </div>

        {/* Create Lesson Form */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--text-secondary)', alignSelf: 'start' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem' }}>Add Slide (Lesson)</h3>
          <form action={createLessonAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Slide Title</label>
              <input name="title" required placeholder="e.g. Introduction to Gravity" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Sequence Order</label>
              <input name="order" type="number" defaultValue={chapter.lessons.length + 1} required style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Add Slide</button>
          </form>
        </div>

      </div>
    </div>
  );
}
