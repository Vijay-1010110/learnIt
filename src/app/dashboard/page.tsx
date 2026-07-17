import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import styles from '@/components/GlobalShell.module.css';
import { Trophy, Flame, BookOpen, Zap, Sparkles } from 'lucide-react';
import { checkProStatus } from '@/lib/subscription';
import { redirect } from 'next/navigation';
import { stripe } from '@/lib/stripe';

export default async function StudentDashboard({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const params = await searchParams;
  const session = await getUserSession();
  
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  let shouldRedirect = false;
  if (params.session_id && stripe) {
    try {
      const checkoutSession = await stripe.checkout.sessions.retrieve(params.session_id);
      console.log('Stripe verification:', checkoutSession.status, checkoutSession.metadata);
      
      if (checkoutSession.status === 'complete' && checkoutSession.metadata?.type === 'PRO_SUBSCRIPTION') {
        const currentPeriodEnd = new Date();
        currentPeriodEnd.setDate(currentPeriodEnd.getDate() + 30);
        
        await prisma.userProfile.upsert({
          where: { userId: session.userId },
          update: {
            subscriptionStatus: 'ACTIVE',
            stripeSubscriptionId: (checkoutSession.subscription as string) || 'manual_sync',
            currentPeriodEnd
          },
          create: {
            userId: session.userId,
            subscriptionStatus: 'ACTIVE',
            stripeSubscriptionId: (checkoutSession.subscription as string) || 'manual_sync',
            currentPeriodEnd
          }
        });
        
        shouldRedirect = true;
      }
    } catch(e) {
      console.error('Stripe sync error:', e);
    }
  }

  if (shouldRedirect) {
    redirect('/dashboard');
  }
  
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  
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

  // Calculate metrics
  let totalLessonsCompleted = 0;
  enrollments.forEach(enr => {
    try {
      const prog = JSON.parse(enr.progress);
      totalLessonsCompleted += Object.keys(prog).length;
    } catch (e) {
      // ignore JSON errors
    }
  });

  // Fetch Recommended Courses (published, not enrolled)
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

  // Dynamic greeting
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 18) greeting = 'Good afternoon';

  const userName = user?.name?.split(' ')[0] || 'Student';

  return (
    <div style={{ animation: 'fadeInDown 0.5s ease', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* HEADER & PRO BANNER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
        <header>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>{greeting}, {userName}!</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', margin: 0 }}>Pick up where you left off and keep the streak alive.</p>
        </header>

        {isPro ? (
          <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1))', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1.25rem 2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#10b981', padding: '0.5rem', borderRadius: '50%' }}>
              <Zap size={24} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#10b981', fontSize: '1.1rem' }}>Pro Membership Active</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Unlimited access to all courses</div>
            </div>
          </div>
        ) : (
          <div style={{ background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(239, 68, 68, 0.1))', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '1.25rem 2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#f59e0b', fontSize: '1.1rem', marginBottom: '0.25rem' }}>Unlock LearnIt Pro</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Get lifetime access to every interactive sandbox.</div>
            </div>
            <Link href="/pro" className="btn btn-primary" style={{ padding: '0.5rem 1rem', background: 'linear-gradient(90deg, #f59e0b, #ef4444)' }}>
              Upgrade
            </Link>
          </div>
        )}
      </div>

      {/* METRICS GRID */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
            <Trophy size={32} color="#60a5fa" />
          </div>
          <div>
            <div className={styles.metricLabel}>LEARNING SCORE</div>
            <div className={styles.metricValue}>{profile.globalLearningScore}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(249, 115, 22, 0.1)' }}>
            <Flame size={32} color="#fb923c" />
          </div>
          <div>
            <div className={styles.metricLabel}>DAY STREAK</div>
            <div className={styles.metricValue}>{profile.streakDays}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
            <BookOpen size={32} color="#10b981" />
          </div>
          <div>
            <div className={styles.metricLabel}>LESSONS COMPLETED</div>
            <div className={styles.metricValue}>{totalLessonsCompleted}</div>
          </div>
        </div>
      </div>

      {/* MY LIBRARY */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', color: 'var(--text-primary)' }}>
        My Library
      </h2>

      <div className={styles.libraryGrid} style={{ marginBottom: '4rem' }}>
        {enrollments.map(enr => {
          let completedLessons = 0;
          try {
            completedLessons = Object.keys(JSON.parse(enr.progress)).length;
          } catch(e) {}
          
          const totalLessons = enr.course.totalLessons || 1; // Fallback to 1 to avoid div by zero
          const progressPercent = Math.min(Math.round((completedLessons / totalLessons) * 100), 100);

          return (
            <div key={enr.id} className={styles.libraryCard}>
              <h3 className={styles.libraryTitle}>{enr.course.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                Enrolled on {enr.createdAt.toLocaleDateString()}
              </p>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  <span>Progress</span>
                  <span style={{ fontWeight: 600 }}>{progressPercent}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(100, 116, 139, 0.25)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${progressPercent}%`, height: '100%', background: '#6366f1', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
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
            <Link href="/courses" style={{ background: '#6366f1', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>
              Explore the Catalog
            </Link>
          </div>
        )}
      </div>

      {/* RECOMMENDED COURSES */}
      {recommendedCourses.length > 0 && (
        <>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', color: 'var(--text-primary)' }}>
            <Sparkles size={24} color="#f59e0b" /> Recommended for You
          </h2>
          <div className={styles.libraryGrid}>
            {recommendedCourses.map(course => (
              <Link key={course.id} href={`/courses/${course.id}`} className={styles.libraryCard} style={{ textDecoration: 'none', transition: 'transform 0.2s', border: '1px solid var(--border-color)' }}>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700 }}>
                  {course.pricingType === 'FREE' ? 'FREE' : 'PREMIUM'}
                </div>
                <h3 className={styles.libraryTitle} style={{ marginTop: '1.5rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
                  {course.description.substring(0, 100)}...
                </p>
                <div style={{ color: '#6366f1', fontSize: '0.875rem', fontWeight: 600 }}>
                  View Course &rarr;
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
