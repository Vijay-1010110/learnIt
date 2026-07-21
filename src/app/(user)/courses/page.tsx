import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import Link from 'next/link';
import styles from './page.module.css';
import { BookOpen, Layers } from 'lucide-react';
import { getUserSession } from '@/lib/auth';
import { checkProStatus } from '@/lib/subscription';

export default async function PublicCourseCatalog() {
  const session = await getUserSession();
  let isPro = false;
  if (session && session.role === 'STUDENT') {
    isPro = await checkProStatus(session.userId);
  }
  const isDev = process.env.NODE_ENV === 'development';
  const allCourses = await prisma.course.findMany({
    where: isDev ? {} : { status: 'PUBLISHED' },
    include: {
      author: true,
      chapters: { include: { lessons: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  const cookieStore = await cookies();
  const preferredLocale = cookieStore.get('NEXT_LOCALE')?.value || 'en';

  const groupedCourses = new Map<string, any[]>();
  for (const course of allCourses) {
    let groupId = course.id;
    try {
      const meta = JSON.parse(course.metadata || '{}');
      if (meta.translationGroupId) {
        groupId = meta.translationGroupId;
      }
    } catch (e) {}

    if (!groupedCourses.has(groupId)) {
      groupedCourses.set(groupId, []);
    }
    groupedCourses.get(groupId)!.push(course);
  }

  const courses = Array.from(groupedCourses.values()).map(group => {
    // Try to find the exact preferred locale
    const preferredCourse = group.find(c => c.language === preferredLocale);
    if (preferredCourse) return preferredCourse;
    
    // Fallback to English
    const englishCourse = group.find(c => c.language === 'en');
    if (englishCourse) return englishCourse;

    // Fallback to whatever is available
    return group[0];
  });

  return (
    <div className={styles.container}>
      {isDev && (
        <div style={{ background: '#ef4444', color: 'white', padding: '0.75rem', textAlign: 'center', fontWeight: 'bold', letterSpacing: '0.05em', borderRadius: '0 0 8px 8px', marginBottom: '1rem' }}>
          ⚠️ DEVELOPER MODE BYPASS ACTIVE - VIEWING DRAFTED & PUBLISHED COURSES
        </div>
      )}
      <header className={styles.hero}>
        <h1 className={styles.title}>Master the Universe</h1>
        <p className={styles.subtitle}>
          Interactive, sandbox-driven courses crafted by top-tier nodes across the network.
        </p>
      </header>

      <div className={styles.grid}>
        {courses.map(course => {
          const totalLessons = course.chapters.reduce((acc, chap) => acc + chap.lessons.length, 0);

          return (
            <Link key={course.id} href={`/courses/${course.id}`} className={styles.card}>
              <div className={`${styles.priceTag} ${course.pricingType !== 'FREE' ? styles.priceTagPremium : ''}`}>
                {course.pricingType === 'FREE' ? 'FREE' : (isPro ? 'PRO' : `$${course.price}`)}
              </div>
              
              <h2 className={styles.courseTitle}>{course.title}</h2>
              <div className={styles.author}>by {course.author?.name || course.author?.email}</div>

              {isDev && (
                <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: course.status === 'PUBLISHED' ? '#10b981' : '#f59e0b', color: 'white', fontWeight: 'bold' }}>
                    STATUS: {course.status}
                  </span>
                  {course.status === 'DRAFT' && (
                    <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#ec4899', color: 'white', fontWeight: 'bold' }}>
                      PROGRESS: {JSON.parse(course.metadata || '{}').draftStatus || 'IN PROGRESS'}
                    </span>
                  )}
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#3b82f6', color: 'white', fontWeight: 'bold' }}>
                    ADMIN: {course.author?.name || course.author?.email}
                  </span>
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#8b5cf6', color: 'white', fontWeight: 'bold' }}>
                    MODIFIED: {new Date(course.updatedAt).toLocaleString()}
                  </span>
                </div>
              )}
              
              <p className={styles.courseDesc}>{course.description}</p>
              
              <div className={styles.meta}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={16} /> {course.chapters.length} Modules
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookOpen size={16} /> {totalLessons} Lessons
                </span>
              </div>
            </Link>
          );
        })}

        {courses.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: '#a1a1aa' }}>
            No courses are currently published to the network.
          </div>
        )}
      </div>
    </div>
  );
}
