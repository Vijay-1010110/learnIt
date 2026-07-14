import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import styles from './courses.module.css';

export default async function CoursesPage() {
  // Fetch Roadmaps and their published courses
  const roadmaps = await prisma.roadmap.findMany({
    orderBy: { order: 'asc' },
    include: {
      courses: {
        where: { status: 'PUBLISHED' },
        orderBy: { order: 'asc' },
      }
    }
  });

  // Also fetch uncategorized published courses
  const uncategorizedCourses = await prisma.course.findMany({
    where: { roadmapId: null, status: 'PUBLISHED' },
    orderBy: { order: 'asc' }
  });

  const hasAnyContent = roadmaps.length > 0 || uncategorizedCourses.length > 0;

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Master New Concepts</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', textAlign: 'center', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        Dive into interactive, bite-sized lessons in math and physics. Select a path below to begin your journey.
      </p>
      
      {!hasAnyContent ? (
        <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔭</div>
          <h3>The universe is empty...</h3>
          <p style={{ marginBottom: '2rem' }}>No courses have been published to the database yet.</p>
          <Link href="/admin" className="btn btn-primary">
            Create a Course
          </Link>
        </div>
      ) : (
        <div className={styles.roadmapContainer}>
          {roadmaps.map(roadmap => (
            <div key={roadmap.id} className={styles.roadmapSection}>
              <div className={styles.roadmapHeader}>
                <h2>{roadmap.title}</h2>
                <p>{roadmap.description}</p>
              </div>
              
              <div className={styles.courseGrid}>
                {roadmap.courses.length === 0 ? (
                  <div className={styles.emptyRoadmap}>Coming Soon...</div>
                ) : (
                  roadmap.courses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))
                )}
              </div>
            </div>
          ))}

          {uncategorizedCourses.length > 0 && (
            <div className={styles.roadmapSection}>
              <div className={styles.roadmapHeader}>
                <h2>More Courses</h2>
                <p>Standalone explorations</p>
              </div>
              <div className={styles.courseGrid}>
                {uncategorizedCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Reusable Course Card Component
function CourseCard({ course }: { course: any }) {
  return (
    <Link href={`/courses/${course.id}`} className={styles.courseLink}>
      <div className={`card ${styles.courseCard}`}>
        <div className={styles.courseImagePlaceholder}>
          ⚛️
        </div>
        <div className={styles.courseContent}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
        </div>
        
        <div className={styles.courseFooter}>
          <div className={styles.metadata}>
            <span className={styles.metaPill}>{course.totalChapters} Chapters</span>
            <span className={styles.metaPill}>{course.totalLessons} Lessons</span>
          </div>
          <span className={styles.arrow}>&rarr;</span>
        </div>
      </div>
    </Link>
  );
}
