import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import LessonPlayer from '@/components/lessons/LessonPlayer';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import { checkProStatus } from '@/lib/subscription';

export const dynamic = 'force-dynamic';

export default async function LessonWrapperPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;

  const decodedLessonId = decodeURIComponent(lessonId);

  // Fetch the Lesson, its parent Course (for back links), and all its Slides ordered
  const lesson = await prisma.lesson.findUnique({
    where: { id: decodedLessonId },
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
  const course = lesson.chapter.course;
  let isEnrolled = false;
  
  if (session && session.role === 'STUDENT') {
    if (course.pricingType === 'FREE') {
      isEnrolled = true;
    } else {
      // PREMIUM COURSE Logic
      // 1. Check if user is an active Pro subscriber
      const isPro = await checkProStatus(session.userId);
      if (isPro) {
        isEnrolled = true;
      } else {
        // 2. Check if user purchased the course individually
        const individualPurchase = await prisma.transaction.findFirst({
          where: {
            userId: session.userId,
            courseId: course.id,
            status: 'COMPLETED'
          }
        });
        if (individualPurchase) {
          isEnrolled = true;
        }
      }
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
            <Link href={`/courses/${course.id}`} className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
              Enroll Now
            </Link>
            <Link href={`/courses/${course.id}`} className="btn" style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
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

  // Find the next lesson ID for the completion screen
  const courseLessons = await prisma.lesson.findMany({
    where: { chapter: { courseId: course.id } },
    include: { chapter: true },
    orderBy: [
      { chapter: { order: 'asc' } },
      { order: 'asc' }
    ]
  });
  const currentIndex = courseLessons.findIndex(l => l.id === decodedLessonId);
  const nextLesson = currentIndex !== -1 && currentIndex < courseLessons.length - 1 ? courseLessons[currentIndex + 1] : null;
  const nextLessonId = nextLesson ? nextLesson.id : null;
  const prevLesson = currentIndex > 0 ? courseLessons[currentIndex - 1] : null;
  const prevLessonId = prevLesson ? prevLesson.id : null;
  const isNextChapter = nextLesson ? nextLesson.chapterId !== lesson.chapterId : false;

  // Find Alternative Translations for this Lesson
  let alternateLessons: Record<string, string> = {};
  try {
    const courseMeta = JSON.parse(lesson.chapter.course.metadata || '{}');
    if (courseMeta.translationGroupId) {
      const allCourses = await prisma.course.findMany();
      const peerCourses = allCourses.filter(c => {
        try {
          const meta = JSON.parse(c.metadata || '{}');
          return meta.translationGroupId === courseMeta.translationGroupId;
        } catch(e) { return false; }
      });
      
      for (const peer of peerCourses) {
        if (peer.id === lesson.chapter.courseId) continue;
        
        const peerLesson = await prisma.lesson.findFirst({
          where: {
            order: lesson.order,
            chapter: {
              courseId: peer.id,
              order: lesson.chapter.order
            }
          }
        });
        
        if (peerLesson) {
          alternateLessons[peer.language] = peerLesson.id;
        }
      }
    }
  } catch(e) {}

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
      {/* We pass the full lesson data to the Client Component Player */}
      <LessonPlayer 
        lesson={lesson} 
        nextLessonId={nextLessonId} 
        prevLessonId={prevLessonId}
        isNextChapter={isNextChapter}
        alternateLessons={alternateLessons} 
      />
    </div>
  );
}
