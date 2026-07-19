import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { enrollInFreeCourse } from '@/actions/student';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '../page.module.css';
import { CheckCircle, Shield, Rocket, Zap } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }): Promise<Metadata> {
  const { courseId } = await params;
  const course = await prisma.course.findUnique({
    where: { id: courseId },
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
  
  const course = await prisma.course.findUnique({
    where: { id: courseId },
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

  let nextUpChapter = '';
  let nextUpLesson = '';

  if (isEnrolled && course.chapters.length > 0) {
    let targetLesson = course.chapters[0]?.lessons[0];
    let targetChapter = course.chapters[0];

    if (resumeLessonId) {
      let foundIndex = -1;
      let foundChapIndex = -1;
      
      for (let i = 0; i < course.chapters.length; i++) {
        const chap = course.chapters[i];
        const lIndex = chap.lessons.findIndex(l => l.id === resumeLessonId);
        if (lIndex !== -1) {
          foundIndex = lIndex;
          foundChapIndex = i;
          break;
        }
      }

      if (foundChapIndex !== -1 && foundIndex !== -1) {
        // If the lesson is completed, advance to next
        const isResumeCompleted = progressData[resumeLessonId] === true || progressData[resumeLessonId]?.completed === true;
        if (isResumeCompleted) {
          const chap = course.chapters[foundChapIndex];
          if (foundIndex + 1 < chap.lessons.length) {
            targetLesson = chap.lessons[foundIndex + 1];
            targetChapter = chap;
          } else if (foundChapIndex + 1 < course.chapters.length) {
            const nextChap = course.chapters[foundChapIndex + 1];
            targetLesson = nextChap.lessons[0];
            targetChapter = nextChap;
          } else {
            // Course is completely finished, just point to the last lesson
            targetLesson = chap.lessons[foundIndex];
            targetChapter = chap;
          }
        } else {
          targetLesson = course.chapters[foundChapIndex].lessons[foundIndex];
          targetChapter = course.chapters[foundChapIndex];
        }
      }
    }
    
    nextUpChapter = targetChapter?.title || '';
    nextUpLesson = targetLesson?.title || '';
    resumeLessonId = targetLesson?.id || null;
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

          <p className={`${styles.subtitle} ${styles.courseDesc}`} style={{ margin: '0', textAlign: 'left', fontSize: '1.25rem', lineHeight: '1.6' }}>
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
              <Link href={`/lessons/${resumeLessonId}`} style={{ display: 'block', textDecoration: 'none' }}>
                <button className={styles.enrollBtn} style={{ background: '#10b981', color: '#064e3b', width: '100%' }}>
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

      <div className={styles.syllabusCard}>
        <h2 className={styles.syllabusTitle}>Course Syllabus</h2>
        
        <div style={{ position: 'relative', paddingLeft: '16px' }}>
        {course.chapters.map((chapter, chapIdx) => {
          const chapLessons = chapter.lessons;
          const chapCompleted = chapLessons.filter(l => progressData[l.id] === true || progressData[l.id]?.completed === true).length;
          const chapTotal = chapLessons.length;
          const chapPercent = chapTotal === 0 ? 0 : (chapCompleted / chapTotal) * 100;
          const isLastChapter = chapIdx === course.chapters.length - 1;
          const isChapterActive = resumeLessonId ? chapLessons.some(l => l.id === resumeLessonId) : false;

          return (
          <div key={chapter.id} style={{ position: 'relative', paddingBottom: isLastChapter ? '0' : '3rem' }}>
            
            {/* Chapter Vertical Line (Connects to next chapter) */}
            {!isLastChapter && (
              <div style={{
                position: 'absolute',
                left: '-7px',
                top: '32px',
                bottom: '-8px',
                width: '2px',
                background: 'rgba(100, 116, 139, 0.25)',
                zIndex: 0
              }}></div>
            )}

            {/* Chapter Node Circle */}
            <div style={{
              position: 'absolute',
              left: '-16px',
              top: '6px',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: chapPercent === 100 ? '#a855f7' : isChapterActive ? '#a855f7' : 'var(--bg-color)',
              border: `3px solid ${chapPercent === 100 ? '#a855f7' : isChapterActive ? '#a855f7' : 'rgba(100, 116, 139, 0.3)'}`,
              boxShadow: isChapterActive && chapPercent !== 100 ? '0 0 0 4px rgba(168, 85, 247, 0.2)' : 'none',
              zIndex: 1
            }}></div>

            <div style={{ paddingLeft: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, lineHeight: 1.3 }}>{chapter.title}</div>
                {isEnrolled && (
                  <div style={{ fontSize: '0.875rem', color: '#a1a1aa', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {chapCompleted}/{chapTotal} Lessons
                  </div>
                )}
              </div>
              {/* No longer using the top chapter progress bar since cards look cleaner, but keeping the space if needed */}
              <div style={{ position: 'relative', marginTop: '1.5rem' }}>
              {chapter.lessons.map((lesson, index) => {
                const isCompleted = isEnrolled && (progressData[lesson.id] === true || progressData[lesson.id]?.completed === true);
                const isNextUp = isEnrolled && lesson.id === resumeLessonId;
                const slideCount = lesson._count?.slides || 0;
                const timeEstimate = Math.max(1, slideCount) * 3;

                return (
                  <Link href={`/lessons/${lesson.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }} key={lesson.id}>
                    <div className={`${styles.lessonCard} ${isNextUp ? styles.lessonCardActive : ''}`}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                        
                        <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                          {/* Node Circle Inside Card */}
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: isCompleted ? '#6366f1' : (isNextUp ? '#312e81' : 'transparent'),
                            border: `2px solid ${isCompleted ? '#6366f1' : (isNextUp ? '#818cf8' : 'rgba(100, 116, 139, 0.3)')}`,
                            boxShadow: isNextUp ? '0 0 0 4px rgba(99,102,241,0.2)' : 'none',
                            flexShrink: 0,
                            marginTop: '2px'
                          }}></div>
                          
                          <div>
                            <div style={{ 
                              color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)', 
                              fontSize: '1.05rem', 
                              fontWeight: isNextUp ? 700 : 600,
                              lineHeight: '1.4'
                            }}>
                              {lesson.title}
                            </div>
                            
                            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <div style={{ display: 'flex', gap: '3px', width: '80px', height: '4px' }}>
                                {Array.from({ length: Math.max(1, slideCount) }).map((_, i) => (
                                  <div 
                                    key={i}
                                    style={{ 
                                      flex: 1, 
                                      height: '100%', 
                                      background: isCompleted ? '#6366f1' : 'rgba(100, 116, 139, 0.25)', 
                                      borderRadius: '2px'
                                    }} 
                                  />
                                ))}
                              </div>
                              <span style={{ fontSize: '0.75rem', color: '#52525b', fontWeight: 700, letterSpacing: '0.05em' }}>
                                {slideCount} SLIDES
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Time Estimate */}
                        <div style={{ fontSize: '0.875rem', color: '#a1a1aa', fontWeight: 600, whiteSpace: 'nowrap', marginLeft: '1rem' }}>
                          {timeEstimate} min
                        </div>

                      </div>
                    </div>
                  </Link>
                );
              })}
              {chapter.lessons.length === 0 && (
                <div style={{ color: '#52525b', fontStyle: 'italic', marginLeft: '8px' }}>No lessons yet.</div>
              )}
              </div>
            </div>
          </div>
          );
        })}
        </div>

        {course.chapters.length === 0 && (
          <div style={{ color: '#a1a1aa' }}>Syllabus is currently being finalized.</div>
        )}
      </div>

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
