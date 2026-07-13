import { getCourses } from '@/actions/courses';
import Link from 'next/link';

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Master New Concepts</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', textAlign: 'center', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        Dive into interactive, bite-sized lessons in math and physics. Select a path below to begin your journey.
      </p>
      
      {courses.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔭</div>
          <h3>The universe is empty...</h3>
          <p style={{ marginBottom: '2rem' }}>No courses have been published to the database yet.</p>
          <Link href="/admin" className="btn btn-primary">
            Create a Course
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {courses.map(course => (
            <Link key={course.id} href={`/courses/${course.id}`} style={{ display: 'block' }}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ 
                  height: '140px', 
                  background: 'linear-gradient(135deg, var(--accent-blue) 0%, #2b6cb0 100%)', 
                  margin: '-2rem -2rem 1.5rem -2rem',
                  borderTopLeftRadius: 'var(--border-radius-lg)',
                  borderTopRightRadius: 'var(--border-radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '4rem'
                }}>
                  {/* Placeholder icon, could be dynamic later */}
                  ⚛️
                </div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{course.title}</h2>
                <p style={{ color: 'var(--text-secondary)', flex: 1 }}>{course.description}</p>
                
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #edf2f7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-blue)' }}>
                    {course.chapters.length} Chapters
                  </span>
                  <span style={{ fontSize: '1.2rem', color: '#cbd5e0' }}>&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
