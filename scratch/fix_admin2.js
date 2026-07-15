const fs = require('fs');

const path = 'src/actions/admin.ts';
let content = fs.readFileSync(path, 'utf-8');

const regex = /name: application\.user\.name \+ ' \(Instructor\)'\r?\n\s*\}\r?\n\s*\]\,\r?\n\s*vectors3d[\s\S]*?chapterId\r?\n\s*\}\r?\n\s*\}\);\r?\n\r?\n\s*await prisma\.slide\.create/m;

const match = content.match(regex);
if (match) {
  console.log("Found match! Replacing...");
  const replacement = `name: application.user.name + ' (Instructor)'
    }
  });

  revalidatePath('/admin/requests');
}

export async function rejectInstructorApplication(applicationId: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'SUPER_ADMIN') throw new Error('Unauthorized');

  await prisma.instructorApplication.update({
    where: { id: applicationId },
    data: { status: 'REJECTED' }
  });

  revalidatePath('/admin/requests');
}

export async function createLesson(courseId: string, chapterId: string, formData: FormData) {
  const title = formData.get('title') as string;
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') throw new Error('Unauthorized');

  const maxOrder = await prisma.lesson.findFirst({
    where: { chapterId },
    orderBy: { order: 'desc' }
  });
  const order = maxOrder ? maxOrder.order + 1 : 1;

  const lesson = await prisma.lesson.create({
    data: {
      title, 
      order, 
      chapterId
    }
  });

  const defaultConfig = JSON.stringify({
    playgroundType: '2D_MATH',
    domain: [-10, 10],
    functions: [],
    variables: []
  });

  await prisma.slide.create`;
  
  content = content.replace(match[0], replacement);
  fs.writeFileSync(path, content);
  console.log("Fixed admin.ts successfully.");
} else {
  console.log("Could not find the exact pattern to replace. Printing file around line 250.");
}
