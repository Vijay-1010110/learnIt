import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/auth';
import DynamicSandboxLoader from '@/components/sandbox/DynamicSandboxLoader';
import MarkdownRenderer from '@/components/sandbox/MarkdownRenderer';

export default async function LessonSlidePage({ 
  params 
}: { 
  params: Promise<{ courseId: string, chapterId: string, lessonId: string }> 
}) {
  const { courseId, chapterId, lessonId } = await params;
  const isUserAdmin = await isAdmin();

  // Fetch the entire chapter with its lessons (slides) ordered
  const chapter = await prisma.chapter.findUnique({
    where: { id: chapterId },
    include: {
      lessons: {
        orderBy: { order: 'asc' }
      }
    }
  });

  if (!chapter) {
    notFound();
  }

  // Find the current lesson in the sequence
  const currentIndex = chapter.lessons.findIndex(l => l.id === lessonId);
  const lesson = chapter.lessons[currentIndex];

  if (!lesson) {
    notFound();
  }

  // Determine previous and next slides
  const prevLesson = currentIndex > 0 ? chapter.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < chapter.lessons.length - 1 ? chapter.lessons[currentIndex + 1] : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Admin Edit Button */}
      {isUserAdmin && (
        <Link 
          href={`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '2rem',
            background: 'var(--accent-blue)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            textDecoration: 'none',
            fontSize: '0.9rem',
            zIndex: 100
          }}
        >
          Edit Slide ✏️
        </Link>
      )}

      {/* Top Navigation Bar */}
      <header style={{ padding: '1rem 2rem', borderBottom: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-card)' }}>
        <Link href={`/courses/${courseId}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
          &larr; Exit Sandbox
        </Link>
        <h1 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          {chapter.title} <span style={{ opacity: 0.5 }}>|</span> Slide {currentIndex + 1} of {chapter.lessons.length}
        </h1>
        <div></div> {/* Spacer */}
      </header>

      {/* Main Sandbox Area */}
      <main style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Theory Section & Dynamic Interactive Engine */}
        <div style={{ width: '100%', maxWidth: '900px', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{lesson.title}</h2>
          {!lesson.content.includes('[SANDBOX]') ? (
            <div key="layout-default">
              <MarkdownRenderer content={lesson.content} />
              <div style={{ marginTop: '2rem', clear: 'both' }}>
                <DynamicSandboxLoader configJson={lesson.sandboxConfigJson} />
              </div>
            </div>
          ) : (
            <div key="layout-inline">
              {lesson.content.split('[SANDBOX]')[0] ? <MarkdownRenderer content={lesson.content.split('[SANDBOX]')[0]} /> : null}
              <div style={{ margin: '1rem 0' }}>
                <DynamicSandboxLoader configJson={lesson.sandboxConfigJson} />
              </div>
              {lesson.content.split('[SANDBOX]')[1] ? <MarkdownRenderer content={lesson.content.split('[SANDBOX]')[1]} /> : null}
            </div>
          )}
        </div>

        {/* Slide Navigation (Next/Prev) */}
        <div style={{ width: '100%', maxWidth: '900px', marginTop: '4rem', paddingTop: '2rem', borderTop: '2px solid #eaeaea', display: 'flex', justifyContent: 'space-between' }}>
          
          {prevLesson ? (
            <Link href={`/courses/${courseId}/chapters/${chapterId}/lessons/${prevLesson.id}`} className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              &larr; Previous Slide
            </Link>
          ) : <div></div>}

          {nextLesson ? (
            <Link href={`/courses/${courseId}/chapters/${chapterId}/lessons/${nextLesson.id}`} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Continue &rarr;
            </Link>
          ) : (
            <Link href={`/courses/${courseId}`} className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'var(--accent-green)' }}>
              Complete Chapter 🎉
            </Link>
          )}

        </div>
      </main>
      
    </div>
  );
}
