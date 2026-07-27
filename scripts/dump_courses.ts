import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: {
            orderBy: { order: 'asc' }
          }
        }
      }
    }
  });

  let out = '';
  for (const c of courses) {
    out += `Course: ${c.title} (${c.language}) - ID: ${c.id}\n`;
    for (const ch of c.chapters) {
      out += `  Chapter [${ch.order}]: ${ch.title} - ID: ${ch.id}\n`;
      for (const l of ch.lessons) {
        out += `    Lesson [${l.order}]: ${l.title} - ID: ${l.id}\n`;
      }
    }
  }
  fs.writeFileSync('courses_dump.txt', out);
}

main().catch(console.error);
