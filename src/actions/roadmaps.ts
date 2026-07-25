'use server';

import { prisma } from '@/lib/prisma';
import { getUserSession, isSuperAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function createRoadmap(data: { title: string; description: string; order?: number }) {
  const session = await getUserSession();
  const superAdmin = await isSuperAdmin();
  if (!session || (session.role !== 'INSTRUCTOR' && !superAdmin)) throw new Error('Unauthorized');

  const roadmap = await prisma.roadmap.create({
    data: {
      title: data.title,
      description: data.description,
      order: data.order || 0
    }
  });

  revalidatePath('/courses');
  revalidatePath('/admin/roadmaps');
  revalidatePath('/citadel-os-8x9q2/roadmaps');
  return roadmap;
}

export async function updateRoadmap(id: string, data: { title: string; description: string; order?: number }) {
  const session = await getUserSession();
  const superAdmin = await isSuperAdmin();
  if (!session || (session.role !== 'INSTRUCTOR' && !superAdmin)) throw new Error('Unauthorized');

  const roadmap = await prisma.roadmap.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      ...(data.order !== undefined && { order: data.order })
    }
  });

  revalidatePath('/courses');
  revalidatePath('/admin/roadmaps');
  revalidatePath('/citadel-os-8x9q2/roadmaps');
  return roadmap;
}

export async function deleteRoadmap(id: string) {
  const session = await getUserSession();
  const superAdmin = await isSuperAdmin();
  if (!session || (session.role !== 'INSTRUCTOR' && !superAdmin)) throw new Error('Unauthorized');

  await prisma.roadmap.delete({
    where: { id }
  });

  revalidatePath('/courses');
  revalidatePath('/admin/roadmaps');
  revalidatePath('/citadel-os-8x9q2/roadmaps');
}

export async function updateRoadmapStructure(roadmapId: string, levels: { title: string; order: number; courseIds: string[] }[]) {
  const session = await getUserSession();
  const superAdmin = await isSuperAdmin();
  if (!session || (session.role !== 'INSTRUCTOR' && !superAdmin)) throw new Error('Unauthorized');

  // Delete all existing levels (this cascades and deletes RoadmapCourse entries as well)
  await prisma.roadmapLevel.deleteMany({
    where: { roadmapId }
  });

  // Re-insert the full level structure
  if (levels.length > 0) {
    await prisma.$transaction(
      levels.map((level) => 
        prisma.roadmapLevel.create({
          data: {
            roadmapId,
            title: level.title,
            order: level.order,
            courses: {
              create: level.courseIds.map((cId, idx) => ({
                courseId: cId,
                order: idx + 1
              }))
            }
          }
        })
      )
    );
  }

  revalidatePath('/courses');
  revalidatePath('/admin/roadmaps');
  revalidatePath('/citadel-os-8x9q2/roadmaps');
}
