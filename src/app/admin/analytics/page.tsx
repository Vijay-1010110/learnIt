import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { BarChart, Users, BookOpen, TrendingUp, CheckSquare } from 'lucide-react';

export default async function AnalyticsDashboard() {
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') redirect('/admin/login');

  const courses = await prisma.course.findMany({
    where: { authorId: session.userId },
    include: {
      enrollments: true
    }
  });

  const totalCourses = courses.length;
  const totalViews = courses.reduce((sum, c) => sum + c.views, 0);
  const totalCompletions = courses.reduce((sum, c) => sum + c.completions, 0);
  const totalEnrollments = courses.reduce((sum, c) => sum + c.enrollments.length, 0);

  // Conversion rate (Views to Enrollments)
  const conversionRate = totalViews > 0 ? ((totalEnrollments / totalViews) * 100).toFixed(1) : '0.0';

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <BarChart size={32} style={{ color: 'var(--accent-blue)' }} />
        <div>
          <h1 style={{ fontSize: '2rem', margin: 0 }}>Analytics Overview</h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Monitor student engagement and course performance.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-blue)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Total Views</span>
            <Users size={18} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{totalViews}</div>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Enrollments</span>
            <BookOpen size={18} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{totalEnrollments}</div>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Conversion Rate</span>
            <TrendingUp size={18} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{conversionRate}%</div>
        </div>
        
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #8b5cf6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Total Completions</span>
            <CheckSquare size={18} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{totalCompletions}</div>
        </div>
      </div>

      {/* Course Breakdown */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Course Breakdown</h2>
      
      {courses.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          You have no courses yet.
        </div>
      ) : (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0,0,0,0.2)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '1rem' }}>Course</th>
                <th style={{ padding: '1rem' }}>Views</th>
                <th style={{ padding: '1rem' }}>Enrollments</th>
                <th style={{ padding: '1rem' }}>Completions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{course.title}</td>
                  <td style={{ padding: '1rem' }}>{course.views}</td>
                  <td style={{ padding: '1rem' }}>{course.enrollments.length}</td>
                  <td style={{ padding: '1rem' }}>{course.completions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
