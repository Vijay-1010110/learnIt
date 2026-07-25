import { getUserSession } from '@/lib/auth';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import RoadmapManager from '@/components/admin/RoadmapManager';

export default async function AdminRoadmapsPage() {
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') {
    notFound();
  }

  // Check if they have the specific permission to manage roadmaps
  const instructor = await prisma.instructor.findUnique({
    where: { id: session.userId },
    include: { profile: true }
  });

  let canManage = false;
  if (instructor?.profile?.permissionsJson) {
    try {
      const perms = JSON.parse(instructor.profile.permissionsJson);
      if (perms.canManageRoadmaps || perms.canPublish) {
        canManage = true;
      }
    } catch(e) {}
  }

  // For this exercise, we'll allow all admins to at least see it, but we could block it:
  if (!canManage) {
    return (
      <div style={{ padding: '2rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px' }}>
        You do not have permission to manage Roadmaps. Please contact a Super Admin.
      </div>
    );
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

  // Depending on whether we want instructors to only add their own courses or any course:
  // Usually, roadmap managers are high-level curriculum builders. We'll show all published courses.
  const allCourses = await prisma.course.findMany({
    select: { id: true, title: true, status: true },
    where: { status: 'PUBLISHED' },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
          Curriculum Roadmaps
        </h1>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Group published courses into logical learning sequences.
        </p>
      </div>
      
      <RoadmapManager initialRoadmaps={initialRoadmaps} allCourses={allCourses} />
    </div>
  );
}
