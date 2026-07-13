import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function CourseOverviewPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: {
            orderBy: { order: 'asc' }
          }
        }
      }
    }
  });

  if (!course) {
    notFound();
  }

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem', maxWidth: '800px' }}>
      <Link href="/courses" style={{ color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        &larr; Back to Catalog
      </Link>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{course.title}</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          {course.description}
        </p>
      </div>

      {course.chapters.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>No chapters available yet.</p>
        </div>
      ) : (
        <div className="timeline">
          {course.chapters.map(chapter => (
            <div key={chapter.id} className="timeline-item" style={{ position: 'relative', marginBottom: '4rem' }}>
              <div className="timeline-node"></div>
              
              <div style={{ marginLeft: '1.5rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>{chapter.title}</h2>
                
                {chapter.lessons.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Lessons coming soon...</p>
                ) : (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {chapter.lessons.map((lesson, idx) => (
                      <Link 
                        key={lesson.id}
                        href={`/courses/${course.id}/chapters/${chapter.id}/lessons/${lesson.id}`}
                        style={{ display: 'block' }}
                      >
                        <div className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center' }}>
                          <div style={{ 
                            width: '40px', height: '40px', 
                            borderRadius: '50%', 
                            background: '#edf2f7', 
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 700, color: 'var(--accent-blue)', marginRight: '1rem'
                          }}>
                            {idx + 1}
                          </div>
                          <div style={{ flex: 1 }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{lesson.title}</h3>
                          </div>
                          <div style={{ color: '#cbd5e0' }}>&rarr;</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
