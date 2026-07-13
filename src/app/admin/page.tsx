import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const totalCourses = await prisma.course.count();
  const totalChapters = await prisma.chapter.count();
  const totalLessons = await prisma.lesson.count();

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Admin Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Welcome to the LearnIt Content Management System.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        
        <div style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--text-secondary)', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500 }}>Total Courses</h3>
          <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{totalCourses}</p>
        </div>

        <div style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--text-secondary)', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500 }}>Total Chapters</h3>
          <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{totalChapters}</p>
        </div>

        <div style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--text-secondary)', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500 }}>Interactive Slides</h3>
          <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-blue)' }}>{totalLessons}</p>
        </div>

      </div>
    </div>
  );
}
