import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { enrollInFreeCourse } from '@/actions/student';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '../page.module.css';
import { CheckCircle, Shield, Rocket, Zap } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';
import type { Metadata } from 'next';
import ResetProgressButton from '@/components/course/ResetProgressButton';
import CourseSyllabus from '@/components/course/CourseSyllabus';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }): Promise<Metadata> {
  const { courseId } = await params;
  const decodedCourseId = decodeURIComponent(courseId);
  const course = await prisma.course.findUnique({
    where: { id: decodedCourseId },
    select: { title: true, description: true }
  });

  if (!course) {
    return { title: 'Course Not Found | LearnIt' };
  }

  return {
    title: `${course.title} | LearnIt`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      type: 'website',
    },
  };
}

export default async function CourseLandingPage({ 
  params,
  searchParams
}: { 
  params: Promise<{ courseId: string }>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { courseId } = await params;
  const search = await searchParams;
  const previewToken = search.preview as string;
  
  const decodedCourseId = decodeURIComponent(courseId);
  const course = await prisma.course.findUnique({
    where: { id: decodedCourseId },
    include: {
      author: true,
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: { 
            orderBy: { order: 'asc' },
            include: { _count: { select: { slides: true } } }
          }
        }
      }
    }
  });

  const session = await getUserSession();
  const isAdmin = session && (session.role === 'INSTRUCTOR' || session.role === 'SUPER_ADMIN');
  const isDev = process.env.NODE_ENV === 'development';
  const hasValidPreviewToken = previewToken === process.env.PREVIEW_TOKEN && !!previewToken;

  if (!course || (course.status !== 'PUBLISHED' && !isAdmin && !isDev && !hasValidPreviewToken)) {
    notFound();
  }
  
  let isEnrolled = false;
  let isPro = false;
  let resumeLessonId: string | null = null;

  let progressData: Record<string, any> = {};

  if (session) {
    isPro = await checkProStatus(session.userId);

    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.userId, courseId: course.id } }
    });
    
    if (enrollment) {
      isEnrolled = true;
      resumeLessonId = enrollment.lastAccessedLessonId;
      if (enrollment.progress) {
        try {
          progressData = typeof enrollment.progress === 'string' ? JSON.parse(enrollment.progress) : enrollment.progress;
        } catch(e) {}
      }
    } else if (isAdmin) {
      // Admins auto-enroll on first lesson completion
      isEnrolled = true;
    } else {
      const transaction = await prisma.transaction.findFirst({
        where: { userId: session.userId, courseId: course.id, status: 'COMPLETED' }
      });
      if (transaction) isEnrolled = true;
    }
  }

  const totalLessons = course.chapters.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedLessons = Object.values(progressData).filter(v => v === true || v?.completed === true).length;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);

  let firstUncompletedLessonId: string | null = null;
  const lastVisitedLessonId = resumeLessonId; // Saved from initial enrollment load
  let nextUpChapter = '';
  let nextUpLesson = '';

  if (isEnrolled && course.chapters.length > 0) {
    for (const chap of course.chapters) {
      for (const les of chap.lessons) {
        const isComp = progressData[les.id] === true || progressData[les.id]?.completed === true;
        if (!isComp && !firstUncompletedLessonId) {
          firstUncompletedLessonId = les.id;
          break;
        }
      }
      if (firstUncompletedLessonId) break;
    }

    let targetLessonId = lastVisitedLessonId || firstUncompletedLessonId;
    if (!targetLessonId) {
       const lastChap = course.chapters[course.chapters.length - 1];
       targetLessonId = lastChap?.lessons[lastChap.lessons.length - 1]?.id || null;
    }
    resumeLessonId = targetLessonId;

    if (targetLessonId) {
      for (const chap of course.chapters) {
         const les = chap.lessons.find(l => l.id === targetLessonId);
         if (les) {
            nextUpChapter = chap.title;
            nextUpLesson = les.title;
            break;
         }
      }
    }
  }

  return (
    <div className={styles.container}>
      {course.status !== 'PUBLISHED' && (
        <div style={{ background: '#fef08a', color: '#854d0e', padding: '0.5rem 1rem', display: 'flex', justifyContent: 'center', fontWeight: 600, width: '100%' }}>
          ⚠️ PREVIEW MODE - This course is currently {course.status} and not visible to students.
        </div>
      )}
      <div className={styles.heroSplit}>
        <div className={styles.heroContent}>
          <div className={styles.mobileBanner}></div>

          <div className={styles.desktopBadge}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
              <Shield size={16} /> Verified Node: {course.author?.name || course.author?.email}
            </div>
          </div>
          
          <h1 className={styles.title} style={{ textAlign: 'left', margin: '0 0 1rem 0' }}>{course.title}</h1>
          
          <div className={styles.metadataRow}>
            {/* Mobile Chips */}
            <div className={`${styles.chip} ${styles.chipPrimary}`}>
              <Shield size={14} /> {course.author?.name || course.author?.email || 'LearnIt'}
            </div>
            <div className={styles.chip}>
              {course.chapters.length} Modules
            </div>
            <div className={styles.chip}>
              {course.chapters.reduce((acc, c) => acc + c.lessons.length, 0)} Lessons
            </div>

            {/* Desktop Stats */}
            <div className={styles.statBlock}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{course.chapters.length}</div>
              <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600 }}>MODULES</div>
            </div>
            <div className={styles.statBlock}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {course.chapters.reduce((acc, c) => acc + c.lessons.length, 0)}
              </div>
              <div style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600 }}>INTERACTIVE LESSONS</div>
            </div>
          </div>

          <p className={`${styles.subtitle} ${styles.courseDesc}`} style={{ margin: '2rem 0 0 0', textAlign: 'left', fontSize: '1.25rem', lineHeight: '1.6' }}>
            {course.description}
          </p>
        </div>

        <div className={styles.enrollBox}>
          {!isEnrolled && (
            <>
              <div style={{ fontSize: (isPro && course.pricingType !== 'FREE') ? '2rem' : '3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {course.pricingType === 'FREE' ? 'FREE' : (isPro ? 'Included with Pro' : `$${course.price}`)}
              </div>
              <div style={{ color: '#a1a1aa', marginBottom: '2rem' }}>
                {isPro ? 'You have unlimited access' : 'Full Lifetime Access'}
              </div>
            </>
          )}

          {isEnrolled ? (
            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
                <span style={{ color: '#a1a1aa', fontSize: '0.875rem', fontWeight: 600 }}>Overall Progress</span>
                <span style={{ color: '#10b981', fontSize: '1.5rem', fontWeight: 800, lineHeight: 1 }}>{progressPercent}%</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(100, 116, 139, 0.25)', borderRadius: '3px', overflow: 'hidden', marginBottom: '2rem' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: '#10b981', transition: 'width 0.5s ease' }}></div>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                Up Next
              </div>
              <div style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.25rem', lineHeight: '1.4' }}>
                {nextUpChapter}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#a1a1aa', fontWeight: 500, marginBottom: '2rem' }}>
                {nextUpLesson}
              </div>
              {resumeLessonId ? (
                <Link href={`/lessons/${resumeLessonId}`} style={{ display: 'block', textDecoration: 'none' }}>
                  <button className={styles.enrollBtn} style={{ background: '#10b981', color: '#064e3b', width: '100%' }}>
                    Resume Learning &rarr;
                  </button>
                </Link>
              ) : (
                <button className={styles.enrollBtn} disabled style={{ opacity: 0.6, cursor: 'not-allowed', background: '#475569', color: '#cbd5e1', width: '100%' }}>
                  Content Coming Soon
                </button>
              )}
              <ResetProgressButton courseId={course.id} />
            </div>
          ) : course.chapters.length === 0 ? (
            <button className={styles.enrollBtn} disabled style={{ opacity: 0.6, cursor: 'not-allowed', background: '#475569', color: '#cbd5e1', width: '100%' }}>
              Coming Soon
            </button>
          ) : course.pricingType === 'FREE' ? (
            <form action={async () => { 'use server'; await enrollInFreeCourse(course.id); }}>
              <button type="submit" className={styles.enrollBtn}>
                <Rocket size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} /> 
                Enroll Now
              </button>
            </form>
          ) : isPro ? (
            <form action={async () => { 'use server'; await enrollInFreeCourse(course.id); }}>
              <button type="submit" className={styles.enrollBtn}>
                <Rocket size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} /> 
                Start Course (Pro)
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

      {/* Compact Interactive Course Curriculum */}
      <CourseSyllabus
        courseId={course.id}
        chapters={course.chapters}
        isEnrolled={isEnrolled}
        progressData={progressData}
        firstUncompletedLessonId={firstUncompletedLessonId}
        lastVisitedLessonId={lastVisitedLessonId}
      />

      {/* Feature Cards Bottom Row */}
      <div className={styles.featureCardsRow} style={{ maxWidth: '1200px', margin: '4rem auto 0 auto' }}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <Zap size={20} />
          </div>
          <div className={styles.featureTitle}>Interactive Visuals</div>
          <div className={styles.featureDesc}>Experience concepts through dynamic animations that you can manipulate in real-time.</div>
        </div>
        
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <Rocket size={20} />
          </div>
          <div className={styles.featureTitle}>Deep Intuition</div>
          <div className={styles.featureDesc}>Focus on the 'Why' behind the concepts. We prioritize conceptual understanding over rote memorization.</div>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <Shield size={20} />
          </div>
          <div className={styles.featureTitle}>Code Examples</div>
          <div className={styles.featureDesc}>See how these mathematical and physical principles are implemented in modern code.</div>
        </div>
      </div>

    </div>
  );
}
