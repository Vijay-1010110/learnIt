import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function injectCourse(jsonPath: string, authorId: string) {
  console.log(`Reading course blueprint from ${jsonPath}...`);
  const fileData = fs.readFileSync(path.resolve(jsonPath), 'utf-8');
  const blueprint = JSON.parse(fileData).course;

  console.log(`Injecting Course: ${blueprint.title}`);

  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create the Course
      const course = await tx.course.create({
        data: {
          title: blueprint.title,
          description: blueprint.description,
          price: blueprint.price || 0,
          pricingType: blueprint.pricingType || 'FREE',
          status: 'PUBLISHED',
          authorId: authorId,
        },
      });

      console.log(`Created Course [${course.id}]`);

      // 2. Iterate through Chapters
      for (const chap of blueprint.chapters) {
        const chapter = await tx.chapter.create({
          data: {
            courseId: course.id,
            title: chap.title,
            order: chap.order,
          },
        });

        // 3. Iterate through Lessons
        for (const less of chap.lessons) {
          const lesson = await tx.lesson.create({
            data: {
              chapterId: chapter.id,
              title: less.title,
              order: less.order,
            },
          });

          // 4. Iterate through Slides
          for (const sld of less.slides) {
            await tx.slide.create({
              data: {
                lessonId: lesson.id,
                title: sld.title || `Slide ${sld.order}`,
                order: sld.order,
                content: sld.content,
                sandboxConfigJson: sld.sandboxConfigJson ? JSON.stringify({
                  schemaVersion: 2,
                  playgroundType: sld.sandboxType === 'MathGraph2D' ? '2D_MATH' : 
                                 (sld.sandboxType === 'PhysicsGraph3D' ? '3D_PHYSICS' : 'EXPRESSION'),
                  ...sld.sandboxConfigJson
                }) : "{}",
              },
            });
          }
        }
      }
      return course;
    });

    console.log(`\nSUCCESS! Course "${result.title}" injected flawlessly.`);
  } catch (error) {
    console.error('Injection failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Ensure an Instructor ID is passed or default to a system admin
const targetFile = process.argv[2];
const authorId = process.argv[3];

if (!targetFile || !authorId) {
  console.log('Usage: npx tsx scripts/inject_course.ts <path_to_json> <instructor_id>');
  process.exit(1);
}

injectCourse(targetFile, authorId);
