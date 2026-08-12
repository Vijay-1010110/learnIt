import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { getUserSession } from '@/lib/auth';
import Link from 'next/link';
import { Award, Flame, User, Rocket, Calendar, Edit3, Trophy } from 'lucide-react';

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

  if (!user) {
    notFound();
  }

  const name = user.name || 'Anonymous Student';
  const bio = user.profile?.bio || 'Learning math and science intuitively.';
  const avatarUrl = user.profile?.avatarUrl || null;
  const score = user.profile?.globalLearningScore || 0;
  const streak = user.profile?.streakDays || 0;
  
  const joinedDate = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(user.createdAt));

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', animation: 'fadeInDown 0.4s ease' }}>
      
      {/* Profile Header */}
      <div className="card" style={{ 
        padding: '3rem 2rem', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', 
        alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.08) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.3)' 
      }}>
        <div style={{ 
          position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', 
          width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)', 
          pointerEvents: 'none' 
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ 
            width: '110px', height: '110px', borderRadius: '50%', margin: '0 auto 1.5rem auto', 
            background: 'var(--bg-card-solid)', border: '4px solid var(--primary-color)', 
            boxShadow: '0 0 25px var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' 
          }}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <User size={48} style={{ color: 'var(--text-secondary)' }} />
            )}
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, margin: '0 0 0.5rem 0' }}>{name}</h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1rem auto' }}>{bio}</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <Calendar size={15} /> Joined {joinedDate}
          </div>
        </div>

        {isOwnProfile && (
          <Link href="/dashboard/settings" className="btn btn-secondary" style={{ marginTop: '1.5rem', padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
            <Edit3 size={15} /> Edit Profile
          </Link>
        )}
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--accent-amber)' }}>
          <Flame size={32} style={{ color: 'var(--accent-amber)', margin: '0 auto 0.75rem auto' }} />
          <div style={{ fontSize: '2.5rem', fontWeight: 900, margin: '0 0 0.25rem 0' }}>{streak}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em' }}>DAY STREAK</div>
        </div>

        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--accent-blue)' }}>
          <Trophy size={32} style={{ color: 'var(--accent-blue)', margin: '0 auto 0.75rem auto' }} />
          <div style={{ fontSize: '2.5rem', fontWeight: 900, margin: '0 0 0.25rem 0' }}>{score}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em' }}>LEARNING XP</div>
        </div>
      </div>

      {/* Achievements Showcase */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Award size={22} style={{ color: 'var(--accent-purple)' }} /> Achievements & Badges
      </h2>

      {user.achievements.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', border: '1px dashed var(--border-color)' }}>
          No badges earned yet. Complete your first lesson challenge to unlock badges!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {user.achievements.map((userAch) => {
            const badge = userAch.achievement;
            const unlockDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(userAch.unlockedAt));
            
            return (
              <div key={userAch.id} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.15)', border: '2px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Award size={28} color="var(--accent-purple)" />
                </div>
                
                <div>
                  <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.05rem', fontWeight: 800 }}>{badge.title}</h3>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.3' }}>{badge.description}</p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-purple)', fontWeight: 700 }}>UNLOCKED {unlockDate.toUpperCase()}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Enrolled Courses */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Rocket size={22} style={{ color: 'var(--accent-blue)' }} /> Currently Learning
      </h2>
      
      {user.enrollments.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Not enrolled in any courses yet.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {user.enrollments.map((enrollment) => {
            const course = enrollment.course;
            let progressObj = {};
            try { progressObj = JSON.parse(enrollment.progress); } catch(e) {}
            const completedCount = Object.keys(progressObj).length;

            return (
              <div key={course.id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: 800 }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 1.5rem 0', flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {course.description}
                </p>
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {completedCount} lessons done
                  </span>
                  <Link href={`/courses/${course.id}`} style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 700, fontSize: '0.875rem' }}>
                    View &rarr;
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
