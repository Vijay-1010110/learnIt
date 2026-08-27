import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import Link from 'next/link';
import styles from './page.module.css';
import { BookOpen, Layers, Code, Users } from 'lucide-react';
import RoadmapSwimlane from './RoadmapSwimlane';
import { getUserSession } from '@/lib/auth';
import { checkProStatus } from '@/lib/subscription';

import enDict from '@/locales/en.json';
import hiDict from '@/locales/hi.json';
import esDict from '@/locales/es.json';

const dictionaries: any = { en: enDict, hi: hiDict, es: esDict };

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
    select: {
      id: true,
      title: true,
      description: true,
      order: true,
      language: true,
      translationGroupId: true,
      levels: {
        orderBy: { order: 'asc' },
        select: {
          id: true,
          title: true,
          order: true,
          language: true,
          translationGroupId: true,
          courses: {
            orderBy: { order: 'asc' },
            select: {
              course: {
                select: {
                  id: true,
                  title: true,
                  description: true,
                  language: true,
                  translationGroupId: true,
                  order: true,
                  status: true,
                  pricingType: true,
                  price: true,
                  hasFreeTrial: true,
                  totalChapters: true,
                  totalLessons: true,
                  views: true,
                  metadata: true,
                  updatedAt: true,
                  author: {
                    select: {
                      name: true,
                      email: true
                    }
                  },
                  _count: {
                    select: {
                      chapters: true
                    }
                  }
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
    select: {
      id: true,
      title: true,
      description: true,
      language: true,
      translationGroupId: true,
      order: true,
      status: true,
      pricingType: true,
      price: true,
      hasFreeTrial: true,
      totalChapters: true,
      totalLessons: true,
      views: true,
      metadata: true,
      updatedAt: true,
      author: {
        select: {
          name: true,
          email: true
        }
      },
      _count: {
        select: {
          chapters: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  const cookieStore = await cookies();
  const preferredLocale = cookieStore.get('NEXT_LOCALE')?.value || 'en';
  
  const dict = dictionaries[preferredLocale] || dictionaries.en;
  const t = (key: string) => dict.explore?.[key] || key;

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
    const cardClass = isTimeline ? styles.timelineCard : styles.card;
    const finalChapters = course.totalChapters > 0 ? course.totalChapters : (course._count?.chapters || 0);
    const finalLessons = course.totalLessons || 0;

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
            <Layers size={16} /> {finalChapters} {t('modules')}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={16} /> {finalLessons} {t('lessons')}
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
        <h1 className={styles.title}>{t('hero_title')}</h1>
        <p className={styles.subtitle}>
          {t('hero_subtitle')}
        </p>
      </header>

      {/* Roadmaps (Swimlanes) */}
      <div className={styles.roadmapsContainer}>
        {processedRoadmaps.map((roadmap: any) => (
          <RoadmapSwimlane key={roadmap.id} roadmap={roadmap} dict={dict} />
        ))}
      </div>

      {/* STANDALONE COURSES SECTION */}
      {processedStandalone.length > 0 && (
        <>
          <h2 className={styles.sectionHeader}>{t('standalone')}</h2>
          <div className={styles.grid}>
            {processedStandalone.map(course => renderCourseCard(course, false))}
          </div>
        </>
      )}

      {processedRoadmaps.length === 0 && processedStandalone.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#a1a1aa' }}>
          {t('no_courses')}
        </div>
      )}
    </div>
  );
}
