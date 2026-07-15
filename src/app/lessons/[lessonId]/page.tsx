import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import LessonPlayer from '@/components/lessons/LessonPlayer';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';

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

  if (!lesson) {
    notFound();
  }

  // Paywall Logic
  const session = await getUserSession();
  const courseId = lesson.chapter.courseId;
  let isEnrolled = false;
  
  if (session && session.role === 'USER') {
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.userId,
          courseId: courseId
        }
      }
    });
    if (enrollment && enrollment.status === 'ACTIVE') {
      isEnrolled = true;
    }
  } else if (session && (session.role === 'INSTRUCTOR' || session.role === 'SUPER_ADMIN')) {
    // Admins always have access
    isEnrolled = true; 
  }

  // Filter slides if not enrolled
  if (!isEnrolled) {
    lesson.slides = lesson.slides.filter(slide => slide.isPreview);
  }

  // If there are no preview slides and user is not enrolled, show Premium Lock
  if (!isEnrolled && lesson.slides.length === 0) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ background: 'var(--bg-card)', padding: '4rem 2rem', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔒</div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Premium Lesson</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Unlock this course to access interactive exercises, deep-dive theory, and hands-on sandboxes.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link href={`/courses/${courseId}`} className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
              Enroll Now
            </Link>
            <Link href={`/courses/${courseId}`} className="btn" style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
              Back to Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If somehow a lesson truly has 0 slides at all
  if (lesson.slides.length === 0) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
      {/* We pass the full lesson data to the Client Component Player */}
      <LessonPlayer lesson={lesson} />
    </div>
  );
}
