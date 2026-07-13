import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LessonEditor from './LessonEditor';

export default async function AdminLessonDetailsPage({ params }: { params: Promise<{ courseId: string, chapterId: string, lessonId: string }> }) {
  const { courseId, chapterId, lessonId } = await params;

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      chapter: {
        include: { course: true }
      }
    }
  });

  if (!lesson) notFound();

  const allLessons = await prisma.lesson.findMany({
    where: { chapterId },
    orderBy: { order: 'asc' }
  });
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return (
    <div>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Link href={`/admin/courses/${courseId}/chapters/${chapterId}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
            &larr; Back to {lesson.chapter.title}
          </Link>
          <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Slide: {lesson.title}</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Use the Sandbox Configurator to define the theory and the interactive engine parameters.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {prevLesson ? (
            <Link href={`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${prevLesson.id}`} className="btn btn-secondary">
              &larr; Prev Slide
            </Link>
          ) : (
            <button className="btn btn-secondary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>&larr; Prev Slide</button>
          )}
          {nextLesson ? (
            <Link href={`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${nextLesson.id}`} className="btn btn-primary">
              Next Slide &rarr;
            </Link>
          ) : (
            <button className="btn btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>Next Slide &rarr;</button>
          )}
        </div>
      </div>

      <LessonEditor lesson={lesson} courseId={courseId} chapterId={chapterId} />
    </div>
  );
}
