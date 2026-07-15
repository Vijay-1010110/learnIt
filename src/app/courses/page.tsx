import { prisma } from '@/lib/prisma';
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
  const courses = await prisma.course.findMany({
    where: { status: 'PUBLISHED' },
    include: {
      author: true,
      chapters: { include: { lessons: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className={styles.container}>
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
