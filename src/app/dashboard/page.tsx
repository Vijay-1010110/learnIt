import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import styles from './dashboard.module.css';

// For the UI Demo, we will mock a logged in user.
// In production, this would be `const session = await getSession();`
const DEMO_USER_EMAIL = 'admin@learnit.com'; 

export default async function DashboardPage() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_USER_EMAIL },
    include: {
      enrollments: {
        include: {
          course: {
            include: {
              roadmap: true
            }
          }
        }
      }
    }
  });

  if (!user) {
    return <div className="container" style={{ paddingTop: '100px' }}>User not found. Run seed script.</div>;
  }

  // Calculate stats
  const activeCourses = user.enrollments.filter(e => e.status === 'ACTIVE');
  const completedCourses = user.enrollments.filter(e => e.status === 'COMPLETED');

  // Helper to calculate progress percentage from JSON
  const getProgressPercentage = (progressStr: string, totalLessons: number) => {
    try {
      const progress = JSON.parse(progressStr);
      const completedCount = Object.values(progress).filter(v => v === true).length;
      if (totalLessons === 0) return 0; // Avoid division by zero
      return Math.round((completedCount / totalLessons) * 100);
    } catch {
      return 0;
    }
  };

  return (
    <div className={styles.dashboardWrapper}>
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.greeting}>Welcome back, {user.name || 'Student'}! 👋</h1>
          <p className={styles.subtitle}>Ready to continue your learning journey?</p>
        </div>
      </header>

      <main className="container">
        
        <section className={styles.statsRow}>
          <div className={styles.statCard}>
            <h3>{activeCourses.length}</h3>
            <p>Active Courses</p>
          </div>
          <div className={styles.statCard}>
            <h3>{completedCourses.length}</h3>
            <p>Completed Courses</p>
          </div>
          <div className={styles.statCard}>
            <h3>{user.enrollments.length}</h3>
            <p>Total Enrollments</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Jump Back In</h2>
            <Link href="/courses" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              Browse Catalog
            </Link>
          </div>

          <div className={styles.grid}>
            {activeCourses.length === 0 ? (
              <div className={styles.emptyState}>
                <p>You haven't started any courses yet.</p>
                <Link href="/courses">Explore Roadmaps</Link>
              </div>
            ) : (
              activeCourses.map(enrollment => {
                const percent = getProgressPercentage(enrollment.progress, enrollment.course.totalLessons);
                
                return (
                  <Link href={`/courses/${enrollment.courseId}`} key={enrollment.id} className={styles.courseCard}>
                    <div className={styles.cardInfo}>
                      <span className={styles.roadmapPill}>{enrollment.course.roadmap?.title || 'General'}</span>
                      <h3>{enrollment.course.title}</h3>
                      <p>{enrollment.course.description.substring(0, 80)}...</p>
                    </div>
                    
                    {/* Circular Progress Ring */}
                    <div className={styles.progressRingWrapper}>
                      <svg className={styles.progressRing} width="80" height="80">
                        <circle className={styles.progressRingCircleBg} stroke="var(--border-color)" strokeWidth="6" fill="transparent" r="34" cx="40" cy="40"/>
                        <circle 
                          className={styles.progressRingCircle} 
                          stroke="var(--accent-green)" 
                          strokeWidth="6" 
                          fill="transparent" 
                          r="34" cx="40" cy="40"
                          style={{
                            strokeDasharray: `${2 * Math.PI * 34}`,
                            strokeDashoffset: `${2 * Math.PI * 34 * (1 - percent / 100)}`
                          }}
                        />
                      </svg>
                      <span className={styles.progressText}>{percent}%</span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </section>

      </main>
    </div>
  );
}
