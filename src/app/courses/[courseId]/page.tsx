import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './CourseNodeMap.module.css';

export default async function CourseNodeMapPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: {
            orderBy: { order: 'asc' },
            include: {
              slides: {
                select: { id: true }
              }
            }
          }
        }
      }
    }
  });

  if (!course) {
    notFound();
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Hero Header */}
      <div className={styles.hero}>
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <Link href="/courses" style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            color: 'rgba(255,255,255,0.8)', 
            marginBottom: '1.5rem', 
            fontWeight: 500,
            textDecoration: 'none'
          }}>
            &larr; Back to Courses
          </Link>
          <h1 className={styles.heroTitle}>
            {course.title}
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)' }}>
            {course.description}
          </p>
        </div>
      </div>

      {/* Node Map Container */}
      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 20 }}>
        <div className={`card ${styles.cardContainer}`}>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            marginBottom: '3rem', 
            paddingBottom: '2rem', 
            borderBottom: '1px solid var(--text-secondary)',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '2.5rem' }}>🏆</div>
              <div>
                <h3 style={{ marginBottom: '0.2rem' }}>Your Progress</h3>
                <p style={{ fontSize: '0.9rem', margin: 0 }}>0 / {course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0)} Lessons Completed</p>
              </div>
            </div>
            {course.chapters[0]?.lessons[0] && (
              <Link 
                href={`/lessons/${course.chapters[0].lessons[0].id}`}
                className="btn btn-primary"
              >
                Resume Learning
              </Link>
            )}
          </div>

          <div style={{ position: 'relative', paddingTop: '2rem', paddingBottom: '4rem' }}>
            {/* The vertical connection line (spine) */}
            <div className={styles.spine}></div>

            {course.chapters.map((chapter, chapterIdx) => (
              <div key={chapter.id} style={{ marginBottom: '5rem', position: 'relative', zIndex: 10 }}>
                {/* Chapter Banner */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
                  <div style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-card)',
                    padding: '0.5rem 2rem',
                    borderRadius: '2rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontSize: '0.85rem',
                    border: '4px solid var(--bg-card)',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    Unit {chapterIdx + 1}: {chapter.title}
                  </div>
                </div>

                {/* Lessons (Nodes) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                  {chapter.lessons.map((lesson, lessonIdx) => {
                    const isLeft = lessonIdx % 2 === 0;
                    
                    return (
                      <div key={lesson.id} className={`${styles.lessonRow} ${isLeft ? styles.lessonLeft : styles.lessonRight}`}>
                        <Link 
                          href={`/lessons/${lesson.id}`}
                          className={`${styles.lessonLink} ${isLeft ? styles.lessonLinkLeft : styles.lessonLinkRight}`}
                        >
                          {/* Horizontal connector line */}
                          <div className={`${styles.connector} ${isLeft ? styles.connectorLeft : styles.connectorRight}`}></div>

                          {/* The Node Circle */}
                          <div className={`${styles.nodeCircle} ${isLeft ? styles.nodeCircleLeft : styles.nodeCircleRight}`}>
                            {lessonIdx === 0 && chapterIdx === 0 ? '▶' : '⭐'}
                          </div>
                          
                          {/* Lesson Title */}
                          <div style={{ marginTop: '1.5rem', maxWidth: '250px' }}>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>
                              {lesson.title}
                            </h4>
                            <p style={{ 
                              fontSize: '0.85rem', 
                              backgroundColor: 'var(--bg-color)', 
                              display: 'inline-block', 
                              padding: '0.2rem 0.5rem', 
                              borderRadius: '4px' 
                            }}>
                              {lesson.slides.length} Interactive Slides
                            </p>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* End Cap */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem', position: 'relative', zIndex: 10 }}>
               <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', border: '4px solid var(--text-secondary)', backgroundColor: 'var(--bg-card)' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
