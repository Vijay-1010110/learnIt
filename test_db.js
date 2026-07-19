const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function run() {
  const instructors = await prisma.instructor.findMany({ include: { authoredCourses: true } });
  console.log('--- DB Check ---');
  console.log('Admins: ' + instructors.length);
  instructors.forEach(i => console.log('Admin: ' + i.email + ' - Courses: ' + i.authoredCourses.length));
}

run();
