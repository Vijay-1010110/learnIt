import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding achievements...');

  const achievements = [
    {
      title: 'First Step',
      description: 'You completed your very first interactive lesson. The journey of a thousand miles begins with a single step.',
      criteria: 'first_lesson'
    },
    {
      title: '7-Day Streak',
      description: 'You maintained a learning streak for 7 consecutive days. Consistency is the key to mastery.',
      criteria: 'streak_7'
    },
    {
      title: 'Physics Master',
      description: 'You mastered the 3D physics engine and completed all kinematic lessons.',
      criteria: 'physics_master'
    }
  ];

  for (const ach of achievements) {
    await prisma.achievement.upsert({
      where: { id: ach.title }, // temporary hack, wait, achievement doesn't have a unique title?
      update: {
        description: ach.description,
        criteria: ach.criteria
      },
      create: {
        title: ach.title,
        description: ach.description,
        criteria: ach.criteria
      }
    }).catch(async (e) => {
        // if where id fails because it expects a UUID, let's just findFirst by title instead
        const existing = await prisma.achievement.findFirst({ where: { title: ach.title }});
        if (existing) {
            await prisma.achievement.update({ where: { id: existing.id }, data: ach });
        } else {
            await prisma.achievement.create({ data: ach });
        }
    });
  }

  console.log('Achievements seeded successfully!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
