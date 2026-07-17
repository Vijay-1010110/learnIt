import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function setupAiAdmin() {
  const email = 'ai-builder@learnit.com';
  
  let aiInstructor = await prisma.instructor.findUnique({
    where: { email }
  });

  if (!aiInstructor) {
    const passwordHash = await bcrypt.hash('SecureAIPassword123!', 10);
    aiInstructor = await prisma.instructor.create({
      data: {
        email,
        passwordHash,
        name: 'AI Course Builder',
        profile: {
          create: {
            bio: 'Automated Course Injection Agent',
            expertiseArea: 'All Subjects',
            permissionsJson: JSON.stringify({ canInjectCourses: true })
          }
        }
      }
    });
    console.log('Created new AI Instructor!');
  } else {
    console.log('AI Instructor already exists.');
  }

  console.log(`\n--- MCP CONFIGURATION ---`);
  console.log(`Instructor UUID: ${aiInstructor.id}`);
  console.log(`Email: ${aiInstructor.email}`);
  console.log(`-------------------------\n`);
}

setupAiAdmin()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
