import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import { Award, Flame, User, Rocket, Calendar } from 'lucide-react';

export default async function PublicProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const session = await getUserSession();
  const isOwnProfile = session?.userId === userId;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      enrollments: {
        include: {
          course: {
            select: { id: true, title: true, description: true }
          }
        }
      },
      achievements: {
        include: {
          achievement: true
        }
      }
    }
  });

  if (!user || user.role !== 'USER' && !user.profile) {
    notFound();
  }

  // Fallback defaults
  const name = user.name || 'Anonymous Student';
  const bio = user.profile?.bio || 'Learning something new every day.';
  const avatarUrl = user.profile?.avatarUrl || null;
  const score = user.profile?.globalLearningScore || 0;
  const streak = user.profile?.streakDays || 0;
  
  // Format join date
  const joinedDate = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(user.createdAt));

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 1rem' }}>
      
      {/* Profile Header */}
      <div style={{ background: 'var(--bg-card)', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border-color)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        
        {/* Decorative background glow */}
        <div style={{ position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: 0, pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 1.5rem auto', background: 'var(--bg-color)', border: '4px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <User size={48} style={{ color: 'var(--text-secondary)' }} />
            )}
          </div>
          <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>{name}</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1rem auto' }}>{bio}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <Calendar size={16} /> Joined {joinedDate}
          </div>
        </div>

        {isOwnProfile && (
          <Link href="/dashboard/settings" style={{ position: 'relative', zIndex: 1 }} className="btn btn-outline">
            Edit Profile
          </Link>
        )}
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid #f59e0b' }}>
          <Flame size={32} style={{ color: '#f59e0b', margin: '0 auto 1rem auto' }} />
          <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0' }}>{streak}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Day Streak</div>
        </div>

        <div className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid #3b82f6' }}>
          <Award size={32} style={{ color: '#3b82f6', margin: '0 auto 1rem auto' }} />
          <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0' }}>{score}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Total XP</div>
        </div>
      </div>

      {/* Achievements Showcase */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Award size={24} style={{ color: '#a855f7' }} /> Badges & Achievements
      </h2>

      {user.achievements.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem', border: '1px dashed var(--border-color)' }}>
          No achievements yet. Complete a lesson to earn your first badge!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {user.achievements.map((userAch) => {
            const badge = userAch.achievement;
            const unlockDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(userAch.unlockedAt));
            
            return (
              <div key={userAch.id} className="card" style={{ position: 'relative', overflow: 'hidden', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                {/* Glow behind icon */}
                <div style={{ position: 'absolute', top: '50%', left: '1.5rem', transform: 'translateY(-50%)', width: '40px', height: '40px', background: 'rgba(168, 85, 247, 0.4)', filter: 'blur(20px)', borderRadius: '50%', zIndex: 0 }}></div>
                
                <div style={{ position: 'relative', zIndex: 1, width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', border: '2px solid rgba(168, 85, 247, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award size={32} color="#a855f7" />
                </div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: 700 }}>{badge.title}</h3>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.3' }}>{badge.description}</p>
                  <div style={{ fontSize: '0.75rem', color: '#a855f7', fontWeight: 600, letterSpacing: '0.05em' }}>UNLOCKED {unlockDate.toUpperCase()}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Enrolled Courses */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Rocket size={24} style={{ color: 'var(--accent-blue)' }} /> Currently Learning
      </h2>
      
      {user.enrollments.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Not enrolled in any courses yet.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {user.enrollments.map((enrollment) => {
            const course = enrollment.course;
            // Parse progress to see completion % roughly based on object keys
            let progressObj = {};
            try { progressObj = JSON.parse(enrollment.progress); } catch(e) {}
            const completedCount = Object.keys(progressObj).length;

            return (
              <div key={course.id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 1.5rem 0', flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {course.description}
                </p>
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {completedCount} lessons completed
                  </span>
                  <Link href={`/courses/${course.id}`} style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
                    View Course &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
