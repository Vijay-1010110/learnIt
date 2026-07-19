import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Essence of Calculus...");

  // 1. Ensure admin user exists (authorId)
  let admin = await prisma.user.findFirst({ where: { email: 'admin@learnit.com' } });
  if (!admin) {
    admin = await prisma.user.create({
      data: {
        id: 'admin_user_id',
        email: 'admin@learnit.com',
        name: 'Admin',
        passwordHash: 'dummy_hash'
      }
    });
  }

  let instructor = await prisma.instructor.findFirst({ where: { email: 'admin@learnit.com' } });
  if (!instructor) {
    instructor = await prisma.instructor.create({
      data: {
        id: 'admin_user_id',
        email: 'admin@learnit.com',
        name: 'Admin Instructor',
        passwordHash: 'dummy_hash'
      }
    });
  }

  // 2. Create Course
  const course = await prisma.course.create({
    data: {
      title: 'Essence of Calculus',
      description: 'A visual, intuition-first journey into the mathematics of continuous change.',
      authorId: admin.id,
      status: 'PUBLISHED',
      order: 10
    }
  });

  // 3. Create Chapter
  const chapter = await prisma.chapter.create({
    data: {
      title: 'The Paradox of the Derivative',
      courseId: course.id,
      order: 1
    }
  });

  // 4. Create Lesson
  const lesson = await prisma.lesson.create({
    data: {
      title: 'The Geometry of Change',
      chapterId: chapter.id,
      order: 1
    }
  });

  // SLIDE 1: Constant Change (Linear)
  const slide1Config = {
    schemaVersion: 1,
    playgroundType: '2D_MATH',
    graphType: 'CUSTOM',
    variables: [
      { id: 'm', value: 1, min: -5, max: 5, label: 'Slope (m)' }
    ],
    tools: [
      { id: 't1', type: 'SLIDER', targetVariableId: 'm', label: 'Adjust Steepness' }
    ],
    functions: [
      { expression: 'm * x + 1', color: '#ff4444' }
    ],
    points: []
  };

  await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      title: 'Constant Change',
      order: 1,
      content: `## The Steepness of a Line\n\nBefore we can talk about a *changing* rate of change, we need to understand a *constant* rate of change.\n\nIn algebra, we call this the **slope** (or steepness) of a line. Play with the slider below. Notice how changing the value of \`m\` physically rotates the line. \n\nWhat happens when \`m\` is negative? What about when it's exactly zero?`,
      sandboxConfigJson: JSON.stringify(slide1Config)
    }
  });

  // SLIDE 2: Shrinking the Gap (Secant to Tangent)
  const slide2Config = {
    schemaVersion: 1,
    playgroundType: '2D_MATH',
    graphType: 'CUSTOM',
    variables: [
      { id: 'a', value: 1, min: -2, max: 3, label: 'Point A (x)' },
      { id: 'dx', value: 2, min: 0.001, max: 3, label: 'Distance (dx)' }
    ],
    tools: [
      { id: 't1', type: 'SLIDER', targetVariableId: 'dx', label: 'Shrink the Gap' }
    ],
    functions: [
      { expression: 'x^2', color: '#888888' },
      // Secant line equation: y - y1 = m(x - x1) => y = m(x - a) + a^2
      // where m = ((a+dx)^2 - a^2) / dx
      { expression: '(((a + dx)^2 - a^2) / dx) * (x - a) + a^2', color: '#4444ff' }
    ],
    points: [
      { x: 'a', y: 'a^2', label: 'A', color: '#4444ff' },
      { x: 'a + dx', y: '(a + dx)^2', label: 'B', color: '#ff4444' }
    ]
  };

  await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      title: 'Shrinking the Gap',
      order: 2,
      content: `## The Secant Line\n\nNow look at a curve, like $y = x^2$. The steepness is constantly changing!\n\nIf we pick a point **A**, how do we find its exact steepness? We can cheat: we pick a second point **B** that is a distance \`dx\` away, and draw a line through them. This is called a **Secant Line**.\n\nDrag the **Distance (dx)** slider to shrink the gap between A and B towards zero. Watch how the Secant line smoothly transforms into the **Tangent Line**!`,
      sandboxConfigJson: JSON.stringify(slide2Config)
    }
  });

  // SLIDE 3: The Limit (Symbol)
  const slide3Config = {
    schemaVersion: 1,
    playgroundType: '2D_MATH',
    graphType: 'CUSTOM',
    variables: [
      { id: 'a', value: 1, min: -2, max: 3, label: 'x' }
    ],
    tools: [
      { id: 't1', type: 'SLIDER', targetVariableId: 'a', label: 'Move Point' }
    ],
    functions: [
      { expression: 'x^2', color: '#888888' },
      { expression: '2 * a * (x - a) + a^2', color: '#22cc22' } // The exact derivative 2x
    ],
    points: [
      { x: 'a', y: 'a^2', label: 'Tangent', color: '#22cc22' }
    ]
  };

  await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      title: 'The Derivative',
      order: 3,
      content: `## The Limit\n\nYou just discovered the **Derivative**. \n\nBy shrinking the gap \`dx\` to zero, you found the exact, instantaneous steepness of the curve at point A. Mathematicians write this "shrinking" process as a **Limit**:\n\n$$ f'(x) = \\lim_{dx \\to 0} \\frac{f(x+dx) - f(x)}{dx} $$\n\nThis single equation is the foundation of all Calculus. Play with the Tangent line above to feel the instantaneous steepness!`,
      sandboxConfigJson: JSON.stringify(slide3Config)
    }
  });

  console.log("Seeding complete! Course ID:", course.id);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
