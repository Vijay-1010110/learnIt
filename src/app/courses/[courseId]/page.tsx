import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { enrollInFreeCourse } from '@/actions/student';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '../page.module.css';
import { CheckCircle, Shield, Rocket, Zap } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';

export default async function CourseLandingPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      author: true,
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: { orderBy: { order: 'asc' } }
        }
      }
    }
  });

  if (!course || course.status !== 'PUBLISHED') {
    notFound();
  }

  const session = await getUserSession();
  
  let isEnrolled = false;
  let isPro = false;
  let resumeLessonId = null;

  let progressData: Record<string, any> = {};

  if (session && session.role === 'STUDENT') {
    isPro = await checkProStatus(session.userId);

    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.userId, courseId: course.id } }
    });
    
    if (enrollment) {
      resumeLessonId = enrollment.lastAccessedLessonId;
      if (enrollment.progress) {
        try {
          progressData = typeof enrollment.progress === 'string' ? JSON.parse(enrollment.progress) : enrollment.progress;
        } catch(e) {}
      }
    }

    if (course.pricingType === 'FREE') {
      isEnrolled = true;
    } else if (isPro) {
      isEnrolled = true;
    } else {
      const transaction = await prisma.transaction.findFirst({
        where: { userId: session.userId, courseId: course.id, status: 'COMPLETED' }
      });
      if (transaction) isEnrolled = true;
    }
  }

  const totalLessons = course.chapters.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedLessons = Object.values(progressData).filter(v => v?.completed).length;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);

  let nextUpChapter = '';
  let nextUpLesson = '';

  if (isEnrolled && course.chapters.length > 0) {
    let targetLesson = course.chapters[0]?.lessons[0];
    let targetChapter = course.chapters[0];

    if (resumeLessonId) {
      for (const chap of course.chapters) {
        const found = chap.lessons.find(l => l.id === resumeLessonId);
        if (found) {
          targetLesson = found;
          targetChapter = chap;
          break;
        }
      }
    }
    
    nextUpChapter = targetChapter?.title || '';
    nextUpLesson = targetLesson?.title || '';
    resumeLessonId = targetLesson?.id || null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.heroSplit}>
        <div className={styles.heroContent}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            <Shield size={16} /> Verified Node: {course.author?.name || course.author?.email}
          </div>
          
          <h1 className={styles.title} style={{ fontSize: '4rem', textAlign: 'left', margin: '0 0 1.5rem 0' }}>{course.title}</h1>
          <p className={styles.subtitle} style={{ margin: '0', textAlign: 'left', fontSize: '1.25rem', lineHeight: '1.6' }}>
            {course.description}
          </p>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#fff' }}>{course.chapters.length}</div>
              <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600 }}>MODULES</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#fff' }}>
                {course.chapters.reduce((acc, c) => acc + c.lessons.length, 0)}
              </div>
              <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600 }}>INTERACTIVE LESSONS</div>
            </div>
          </div>
        </div>

        <div className={styles.enrollBox}>
          {!isEnrolled && (
            <>
              <div style={{ fontSize: (isPro && course.pricingType !== 'FREE') ? '2rem' : '3rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
                {course.pricingType === 'FREE' ? 'FREE' : (isPro ? 'Included with Pro' : `$${course.price}`)}
              </div>
              <div style={{ color: '#a1a1aa', marginBottom: '2rem' }}>
                {isPro ? 'You have unlimited access' : 'Full Lifetime Access'}
              </div>
            </>
          )}

          {isEnrolled ? (
            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                <span style={{ color: '#a1a1aa' }}>Overall Progress</span>
                <span style={{ color: '#10b981' }}>{progressPercent}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: '#10b981', transition: 'width 0.5s ease' }}></div>
              </div>
              <div style={{ fontSize: '0.875rem', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                Up Next
              </div>
              <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 600, marginBottom: '1.5rem', lineHeight: '1.4' }}>
                {nextUpChapter} <br/>
                <span style={{ color: '#a1a1aa', fontWeight: 400 }}>{nextUpLesson}</span>
              </div>
              <Link href={`/lessons/${resumeLessonId}`} style={{ display: 'block', textDecoration: 'none' }}>
                <button className={styles.enrollBtn} style={{ background: '#10b981' }}>
                  Resume Learning &rarr;
                </button>
              </Link>
            </div>
          ) : course.pricingType === 'FREE' ? (
            <form action={async () => { 'use server'; await enrollInFreeCourse(course.id); }}>
              <button type="submit" className={styles.enrollBtn}>
                <Rocket size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} /> 
                Enroll Now
              </button>
            </form>
          ) : (
            <Link href={`/checkout/${course.id}`} style={{ display: 'block', textDecoration: 'none' }}>
              <button className={styles.enrollBtn}>
                Purchase Access &rarr;
              </button>
            </Link>
          )}
          
          {!isEnrolled && (
            <ul style={{ listStyle: 'none', padding: 0, margin: '2rem 0 0 0', textAlign: 'left', color: '#a1a1aa', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle size={16} color="#10b981" /> Full Sandbox Engine Access</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle size={16} color="#10b981" /> Gamification Tracking</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><CheckCircle size={16} color="#10b981" /> Premium Certificate</li>
            </ul>
          )}
        </div>
      </div>

      <div className={styles.syllabusCard}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 2rem 0', letterSpacing: '-0.02em' }}>Course Syllabus</h2>
        
        {course.chapters.map(chapter => {
          const chapTotal = chapter.lessons.length;
          const chapCompleted = chapter.lessons.filter(l => progressData[l.id]?.completed).length;
          const chapPercent = chapTotal === 0 ? 0 : Math.round((chapCompleted / chapTotal) * 100);

          return (
          <div key={chapter.id} style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.75rem' }}>
              <div className={styles.chapterTitle} style={{ margin: 0 }}>{chapter.title}</div>
              {isEnrolled && (
                <div style={{ fontSize: '0.875rem', color: '#a1a1aa', fontWeight: 600 }}>
                  {chapCompleted}/{chapTotal} Lessons
                </div>
              )}
            </div>
            
            {isEnrolled && (
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ width: `${chapPercent}%`, height: '100%', background: '#6366f1', transition: 'width 0.5s ease' }}></div>
              </div>
            )}

            <ul className={styles.lessonList}>
              {chapter.lessons.map(lesson => {
                const isCompleted = isEnrolled && progressData[lesson.id]?.completed;
                return (
                <li key={lesson.id} className={styles.lessonItem} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0' }}>
                  {isEnrolled && (
                    isCompleted ? (
                      <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0 }} />
                    ) : (
                      <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', flexShrink: 0 }}></div>
                    )
                  )}
                  <span style={{ color: isCompleted ? '#a1a1aa' : '#fff' }}>{lesson.title}</span>
                </li>
                );
              })}
              {chapter.lessons.length === 0 && (
                <li className={styles.lessonItem} style={{ color: '#52525b', fontStyle: 'italic' }}>No lessons yet.</li>
              )}
            </ul>
          </div>
          );
        })}

        {course.chapters.length === 0 && (
          <div style={{ color: '#a1a1aa' }}>Syllabus is currently being finalized.</div>
        )}
      </div>
    </div>
  );
}
