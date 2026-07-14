import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import LessonPlayer from '@/components/lessons/LessonPlayer';

export default async function LessonWrapperPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;

  // Fetch the Lesson, its parent Course (for back links), and all its Slides ordered
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      chapter: {
        include: {
          course: true
        }
      },
      slides: {
        orderBy: { order: 'asc' }
      }
    }
  });

  if (!lesson || lesson.slides.length === 0) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
      {/* We pass the full lesson data to the Client Component Player */}
      <LessonPlayer lesson={lesson} />
    </div>
  );
}
