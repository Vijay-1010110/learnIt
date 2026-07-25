import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import Link from 'next/link';
import styles from './page.module.css';
import { BookOpen, Layers, Code, Users } from 'lucide-react';
import { getUserSession } from '@/lib/auth';
import { checkProStatus } from '@/lib/subscription';

export default async function PublicCourseCatalog() {
  const session = await getUserSession();
  let isPro = false;
  if (session && session.role === 'STUDENT') {
    isPro = await checkProStatus(session.userId);
  }
  const isDev = process.env.NODE_ENV === 'development';

  // Fetch Roadmaps
  const roadmapsRaw = await prisma.roadmap.findMany({
    orderBy: { order: 'asc' },
    include: {
      levels: {
        orderBy: { order: 'asc' },
        include: {
          courses: {
            orderBy: { order: 'asc' },
            include: {
              course: {
                include: {
                  author: true,
                  chapters: { include: { lessons: true } }
                }
              }
            }
          }
        }
      }
    }
  });

  const roadmaps = roadmapsRaw.map(r => {
    // filter courses based on dev/published status within levels
    const levels = r.levels.map(lvl => {
      const courses = lvl.courses
        .map(rc => rc.course)
        .filter(c => isDev || c.status === 'PUBLISHED');
      return { ...lvl, courses };
    });
    return { ...r, levels };
  });

  // Fetch Standalone Courses
  const standaloneCourses = await prisma.course.findMany({
    where: {
      roadmapCourses: { none: {} },
      ...(isDev ? {} : { status: 'PUBLISHED' })
    },
    include: {
      author: true,
      chapters: { include: { lessons: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  const cookieStore = await cookies();
  const preferredLocale = cookieStore.get('NEXT_LOCALE')?.value || 'en';

  // Helper to filter items by localization groups
  function filterByLocale(items: any[]) {
    const grouped = new Map<string, any[]>();
    for (const item of items) {
      let groupId = item.id;
      // Fallback for courses using metadata, or direct field for roadmap/levels
      if (item.translationGroupId) {
        groupId = item.translationGroupId;
      } else {
        try {
          const meta = JSON.parse(item.metadata || '{}');
          if (meta.translationGroupId) groupId = meta.translationGroupId;
        } catch (e) {}
      }

      if (!grouped.has(groupId)) grouped.set(groupId, []);
      grouped.get(groupId)!.push(item);
    }

    return Array.from(grouped.values()).map(group => {
      const preferredItem = group.find(c => c.language === preferredLocale);
      if (preferredItem) return preferredItem;
      const englishItem = group.find(c => c.language === 'en');
      if (englishItem) return englishItem;
      return group[0];
    });
  }

  // Filter roadmaps and their levels
  const localizedRoadmaps = filterByLocale(roadmaps);
  
  const processedRoadmaps = localizedRoadmaps.map((roadmap: any) => ({
    ...roadmap,
    levels: filterByLocale(roadmap.levels).map((lvl: any) => ({
      ...lvl,
      courses: filterByLocale(lvl.courses)
    })).filter((lvl: any) => lvl.courses.length > 0)
  })).filter((r: any) => r.levels.length > 0);

  const processedStandalone = filterByLocale(standaloneCourses);

  const renderCourseCard = (course: any, isTimeline = false, index = 0) => {
    const totalLessons = course.chapters.reduce((acc: number, chap: any) => acc + chap.lessons.length, 0);
    const cardClass = isTimeline ? styles.timelineCard : styles.card;
    const finalChapters = course.totalChapters > 0 ? course.totalChapters : course.chapters.length;
    const finalLessons = course.totalLessons > 0 ? course.totalLessons : totalLessons;

    return (
      <Link key={course.id} href={`/courses/${course.id}`} className={cardClass}>
        {isTimeline && (
          <div className={styles.courseOrderBadge}>{index}</div>
        )}
        <div className={`${styles.priceTag} ${course.pricingType !== 'FREE' ? styles.priceTagPremium : ''}`}>
          {course.pricingType === 'FREE' ? 'FREE' : (isPro ? 'PRO' : `$${course.price}`)}
        </div>
        
        <h2 className={styles.courseTitle}>{course.title}</h2>
        <div className={styles.author}>by {course.author?.name || course.author?.email}</div>

        {(isDev || course.status === 'DRAFT') && (
          <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: course.status === 'PUBLISHED' ? '#10b981' : '#f59e0b', color: 'white', fontWeight: 'bold' }}>
              {course.status === 'DRAFT' ? 'COMING SOON / IN DEV' : `STATUS: ${course.status}`}
            </span>
            {isDev && course.status === 'DRAFT' && (
              <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#ec4899', color: 'white', fontWeight: 'bold' }}>
                PROGRESS: {JSON.parse(course.metadata || '{}').draftStatus || 'IN PROGRESS'}
              </span>
            )}
            {isDev && (
              <>
                <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#3b82f6', color: 'white', fontWeight: 'bold' }}>
                  ADMIN: {course.author?.name || course.author?.email}
                </span>
                <span suppressHydrationWarning style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#8b5cf6', color: 'white', fontWeight: 'bold' }}>
                  MODIFIED: {new Date(course.updatedAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        )}
        
        <p className={styles.courseDesc}>{course.description}</p>
        
        <div className={styles.meta}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={16} /> {finalChapters} Modules
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={16} /> {finalLessons} Lessons
          </span>
        </div>
      </Link>
    );
  };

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

      {/* Roadmaps (Swimlanes) */}
      <div className={styles.roadmapsContainer}>
        {processedRoadmaps.map((roadmap) => (
          <div key={roadmap.id} className={styles.roadmapSwimlane}>
            <div className={styles.roadmapHeader}>
              <h2 className={styles.roadmapTitle}>{roadmap.title}</h2>
              <p className={styles.roadmapDescription}>{roadmap.description}</p>
            </div>
            
            <div className={styles.swimlaneScroll}>
              {roadmap.levels.map((level, lvlIdx) => (
                <div key={level.id} className={styles.levelColumn}>
                  <h3 className={styles.levelTitle}>
                    <span className={styles.levelBadge}>Phase {lvlIdx + 1}</span>
                    {level.title}
                  </h3>
                  
                  <div className={styles.levelCourses}>
                    {level.courses.map((course: any) => (
                      <Link href={`/courses/${course.id}`} key={course.id} className={styles.courseSquareCard}>
                        <div className={styles.courseSquareHeader}>
                          <div className={styles.courseIconWrap}>
                            <Code size={20} className={styles.courseIcon} />
                          </div>
                          <span className={styles.courseStats}>
                            <Users size={14} /> {course.views}
                          </span>
                        </div>
                        <h4 className={styles.courseSquareTitle}>{course.title}</h4>
                        <p className={styles.courseSquareDesc}>{course.description}</p>
                        
                        <div className={styles.courseSquareFooter}>
                          <div className={styles.courseSquareMeta}>
                            <BookOpen size={14} />
                            <span>{course.totalChapters} Chapters</span>
                          </div>
                          <span className={styles.courseSquarePrice}>
                            {course.pricingType === 'FREE' ? 'Free' : `$${course.price}`}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* STANDALONE COURSES SECTION */}
      {processedStandalone.length > 0 && (
        <>
          <h2 className={styles.sectionHeader}>Standalone Courses</h2>
          <div className={styles.grid}>
            {processedStandalone.map(course => renderCourseCard(course, false))}
          </div>
        </>
      )}

      {processedRoadmaps.length === 0 && processedStandalone.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#a1a1aa' }}>
          No courses are currently published to the network.
        </div>
      )}
    </div>
  );
}
