import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '@/components/GlobalShell.module.css';
import { Trophy, Flame, BookOpen, Zap, Sparkles, ArrowRight, PlayCircle } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';
import { redirect } from 'next/navigation';

export default async function StudentDashboard({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const params = await searchParams;
  const session = await getUserSession();
  
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  if (params.session_id) {
    redirect('/dashboard');
  }
  
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  
  if (!user) {
    redirect('/api/auth/logout');
  }
  
  const profile = await prisma.userProfile.upsert({
    where: { userId: session.userId },
    update: {},
    create: { userId: session.userId }
  });

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: session.userId },
    include: { course: true },
    orderBy: { updatedAt: 'desc' }
  });

  const isPro = await checkProStatus(session.userId);

  let totalLessonsCompleted = 0;
  enrollments.forEach(enr => {
    try {
      const prog = JSON.parse(enr.progress);
      totalLessonsCompleted += Object.keys(prog).length;
    } catch (e) {}
  });

  const enrolledCourseIds = enrollments.map(e => e.courseId);
  const recommendedCourses = await prisma.course.findMany({
    where: {
      status: 'PUBLISHED',
      id: { notIn: enrolledCourseIds }
    },
    take: 3,
    orderBy: { createdAt: 'desc' },
    include: { author: true }
  });

  const hour = new Date().getHours();
  let greeting = 'Good evening';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 18) greeting = 'Good afternoon';

  const userName = user?.name?.split(' ')[0] || 'Student';

  // Find most recent active enrollment for Quick Resume
  const activeEnrollment = enrollments.find(e => e.lastAccessedLessonId) || enrollments[0];

  return (
    <div style={{ animation: 'fadeInDown 0.4s ease', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* HEADER & PRO BANNER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>
            {greeting}, <span className="gradient-text">{userName}</span>!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Pick up where you left off and keep building your intuition.</p>
        </div>

        {isPro ? (
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(56, 189, 248, 0.15))', 
            border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem 1.5rem', borderRadius: '16px', 
            display: 'flex', alignItems: 'center', gap: '1rem', backdropFilter: 'var(--glass-backdrop)'
          }}>
            <div style={{ background: 'var(--accent-green)', padding: '0.5rem', borderRadius: '50%', color: '#fff', display: 'flex' }}>
              <Zap size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 800, color: 'var(--accent-green)', fontSize: '0.95rem' }}>PRO UNLOCKED</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Unlimited access to all courses</div>
            </div>
          </div>
        ) : (
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(239, 68, 68, 0.15))', 
            border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.85rem 1.5rem', borderRadius: '16px', 
            display: 'flex', alignItems: 'center', gap: '1.5rem', backdropFilter: 'var(--glass-backdrop)'
          }}>
            <div>
              <div style={{ fontWeight: 800, color: 'var(--accent-amber)', fontSize: '0.95rem' }}>Unlock LearnIt Pro</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Access every 2D/3D sandbox forever.</div>
            </div>
            <Link href="/pro" className="btn btn-amber" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
              Upgrade
            </Link>
          </div>
        )}
      </div>

      {/* QUICK RESUME BANNER */}
      {activeEnrollment && (
        <div className="card" style={{ 
          marginBottom: '2.5rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.08) 100%)', 
          border: '1px solid rgba(99, 102, 241, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' 
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#6366f1', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <PlayCircle size={16} /> Continue Learning
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem' }}>{activeEnrollment.course.title}</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Ready to solve your next interactive sandbox challenge?</p>
          </div>
          <Link href={activeEnrollment.lastAccessedLessonId ? `/lessons/${activeEnrollment.lastAccessedLessonId}` : `/courses/${activeEnrollment.course.id}`} className="btn btn-primary">
            Resume Lesson <ArrowRight size={18} />
          </Link>
        </div>
      )}

      {/* METRICS GRID */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(56, 189, 248, 0.15)' }}>
            <Trophy size={28} color="#38bdf8" />
          </div>
          <div>
            <div className={styles.metricLabel}>LEARNING SCORE</div>
            <div className={styles.metricValue}>{profile.globalLearningScore}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(245, 158, 11, 0.15)' }}>
            <Flame size={28} color="#f59e0b" />
          </div>
          <div>
            <div className={styles.metricLabel}>DAY STREAK</div>
            <div className={styles.metricValue}>{profile.streakDays}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
            <BookOpen size={28} color="#10b981" />
          </div>
          <div>
            <div className={styles.metricLabel}>LESSONS COMPLETED</div>
            <div className={styles.metricValue}>{totalLessonsCompleted}</div>
          </div>
        </div>
      </div>

      {/* MY LIBRARY */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>My Library</h2>
        <Link href="/courses" style={{ color: 'var(--accent-blue)', fontSize: '0.9rem', fontWeight: 600 }}>Explore More &rarr;</Link>
      </div>

      <div className={styles.libraryGrid} style={{ marginBottom: '4rem' }}>
        {enrollments.map(enr => {
          let completedLessons = 0;
          try {
            completedLessons = Object.keys(JSON.parse(enr.progress)).length;
          } catch(e) {}
          
          const totalLessons = enr.course.totalLessons || 1;
          const progressPercent = Math.min(Math.round((completedLessons / totalLessons) * 100), 100);

          return (
            <div key={enr.id} className={styles.libraryCard}>
              <h3 className={styles.libraryTitle}>{enr.course.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Enrolled on {enr.createdAt.toLocaleDateString()}
              </p>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  <span>Progress</span>
                  <span>{progressPercent}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(148, 163, 184, 0.15)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #6366f1, #38bdf8)', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {completedLessons} of {enr.course.totalLessons} lessons completed
                </div>
              </div>
              
              {enr.lastAccessedLessonId ? (
                <Link href={`/lessons/${enr.lastAccessedLessonId}`} className={styles.libraryResume}>
                  Resume Learning
                </Link>
              ) : (
                <Link href={`/courses/${enr.course.id}`} className={styles.libraryResume}>
                  Start Course
                </Link>
              )}
            </div>
          );
        })}

        {enrollments.length === 0 && (
          <div style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '16px', border: '1px dashed var(--border-color)' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>You haven't enrolled in any courses yet.</p>
            <Link href="/courses" className="btn btn-primary">
              Explore the Catalog
            </Link>
          </div>
        )}
      </div>

      {/* RECOMMENDED COURSES */}
      {recommendedCourses.length > 0 && (
        <>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
            <Sparkles size={22} color="#f59e0b" /> Recommended Courses
          </h2>
          <div className={styles.libraryGrid}>
            {recommendedCourses.map(course => (
              <Link key={course.id} href={`/courses/${course.id}`} className={styles.libraryCard} style={{ textDecoration: 'none' }}>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700 }}>
                  {course.pricingType === 'FREE' ? 'FREE' : 'PREMIUM'}
                </div>
                <h3 className={styles.libraryTitle} style={{ marginTop: '1.25rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem', flex: 1 }}>
                  {course.description.substring(0, 90)}...
                </p>
                <div style={{ color: 'var(--accent-blue)', fontSize: '0.875rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  View Details &rarr;
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
