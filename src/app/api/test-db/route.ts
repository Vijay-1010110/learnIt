import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  const allCourses = await prisma.course.findMany({ select: { id: true, title: true, status: true } });
  
  if (id) {
    const course = await prisma.course.findUnique({ where: { id } });
    return NextResponse.json({ allCourses, foundCourse: course });
  }

  return NextResponse.json({ allCourses });
}
