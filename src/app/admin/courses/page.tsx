import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { createCourse } from '@/actions/admin';

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { chapters: true } } }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Manage Courses</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Create and manage your interactive curriculum.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        
        {/* Course List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {courses.map(course => (
            <Link key={course.id} href={`/admin/courses/${course.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'border-color 0.2s' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>{course.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{course._count.chapters} Chapters</p>
                </div>
                <span style={{ color: 'var(--accent-blue)', fontWeight: 500 }}>Edit &rarr;</span>
              </div>
            </Link>
          ))}
          {courses.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No courses found. Create one to get started.</p>}
        </div>

        {/* Create Course Form */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--text-secondary)', alignSelf: 'start' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem' }}>Create New Course</h3>
          <form action={createCourse} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Course Title</label>
              <input name="title" required placeholder="e.g. Interactive Physics" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Description</label>
              <textarea name="description" required rows={3} placeholder="A short description..." style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Create Course</button>
          </form>
        </div>

      </div>
    </div>
  );
}
