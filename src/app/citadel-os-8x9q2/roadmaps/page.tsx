import { isSuperAdmin } from '@/lib/auth';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import RoadmapManager from '@/components/admin/RoadmapManager';

export default async function SuperAdminRoadmapsPage() {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) {
    notFound();
  }

  const initialRoadmaps = await prisma.roadmap.findMany({
    include: {
      levels: {
        orderBy: { order: 'asc' },
        include: {
          courses: {
            orderBy: { order: 'asc' },
            include: { course: true }
          }
        }
      }
    },
    orderBy: { order: 'asc' }
  });

  const allCourses = await prisma.course.findMany({
    select: { id: true, title: true, status: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', color: '#fff' }}>
          Roadmap Builder
        </h1>
        <p style={{ color: '#a1a1aa', margin: 0 }}>
          Manage global curriculums and sequence courses into learning paths.
        </p>
      </div>
      
      <RoadmapManager initialRoadmaps={initialRoadmaps} allCourses={allCourses} />
    </div>
  );
}
