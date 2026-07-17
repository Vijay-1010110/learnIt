import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { enrollInFreeCourse } from '@/actions/student';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '../page.module.css';
import { CheckCircle, Shield, Rocket, Zap } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';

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
  let resumeLessonId = null;

  let progressData: Record<string, any> = {};

  if (session) {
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
    } else if (isAdmin) {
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
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                <span style={{ color: '#a1a1aa' }}>Overall Progress</span>
                <span style={{ color: '#10b981' }}>{progressPercent}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(100, 116, 139, 0.25)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: '#10b981', transition: 'width 0.5s ease' }}></div>
              </div>
              <div style={{ fontSize: '0.875rem', color: '#a1a1aa', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                Up Next
              </div>
              <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '1.5rem', lineHeight: '1.4' }}>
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
        <h2 className={styles.syllabusTitle}>Course Syllabus</h2>
        
        <div style={{ position: 'relative', paddingLeft: '16px' }}>
        {course.chapters.map((chapter, chapIdx) => {
          const chapLessons = chapter.lessons;
          const chapCompleted = chapLessons.filter(l => progressData[l.id]?.completed).length;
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
              
              {isEnrolled && (
                <div style={{ display: 'flex', gap: '4px', width: '100%', height: '4px', marginBottom: '1.5rem' }}>
                  {chapter.lessons.map((lesson) => {
                    const isCompleted = progressData[lesson.id]?.completed;
                    return (
                      <div 
                        key={lesson.id} 
                        style={{ 
                          flex: 1, 
                          height: '100%', 
                          background: isCompleted ? '#6366f1' : 'rgba(100, 116, 139, 0.25)', 
                          borderRadius: '2px',
                          transition: 'background 0.3s ease'
                        }} 
                      />
                    );
                  })}
                </div>
              )}

              <div style={{ position: 'relative', marginTop: '1.5rem' }}>
              {chapter.lessons.map((lesson, index) => {
                const isCompleted = isEnrolled && progressData[lesson.id]?.completed;
                const isNextUp = isEnrolled && lesson.id === resumeLessonId;
                const isLast = index === chapter.lessons.length - 1;
                const slideCount = lesson._count?.slides || 0;

                return (
                  <div key={lesson.id} style={{ position: 'relative', paddingBottom: isLast ? '0' : '2.5rem' }}>
                    {/* Vertical Line */}
                    {!isLast && (
                      <div style={{
                        position: 'absolute',
                        left: '-17px',
                        top: '22px',
                        bottom: '-6px',
                        width: '2px',
                        background: isCompleted ? '#6366f1' : 'rgba(100, 116, 139, 0.25)',
                        zIndex: 0
                      }}></div>
                    )}
                    
                    {/* Node Circle */}
                    <div style={{
                      position: 'absolute',
                      left: '-24px',
                      top: '6px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: isCompleted ? '#6366f1' : (isNextUp ? '#312e81' : 'transparent'),
                      border: `2px solid ${isCompleted ? '#6366f1' : (isNextUp ? '#818cf8' : 'rgba(100, 116, 139, 0.3)')}`,
                      boxShadow: isNextUp ? '0 0 0 4px rgba(99,102,241,0.2)' : 'none',
                      boxSizing: 'border-box',
                      zIndex: 1
                    }}></div>

                    {/* Lesson Content */}
                    <div style={{ marginLeft: '8px' }}>
                      <div style={{ 
                        color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)', 
                        fontSize: '1.05rem', 
                        fontWeight: isNextUp ? 600 : 500,
                        transition: 'color 0.2s ease',
                        lineHeight: '1.4'
                      }}>
                        {lesson.title}
                      </div>
                      
                      <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '3px', width: '100px', height: '4px' }}>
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
                        <span style={{ fontSize: '0.75rem', color: '#52525b', fontWeight: 600 }}>
                          {slideCount} SLIDES
                        </span>
                      </div>
                      
                    </div>
                  </div>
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
    </div>
  );
}
