import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const curriculumData = [
  {
    title: "Mathematical Foundations",
    description: "The language needed to speak calculus. Build the language of mathematics needed for calculus.",
    modules: [
      {
        title: "Why Mathematics Exists",
        lessons: ["Why Mathematics Exists", "What Does Mathematics Actually Study?", "Why Mathematics Keeps Growing"]
      },
      {
        title: "Numbers and Quantities",
        lessons: ["What is a number?", "Counting Numbers", "Integers", "Fractions", "Rational Numbers", "Irrational Numbers", "Real Numbers", "Infinity", "Number Line", "Magnitude", "Absolute Value", "Comparing Numbers"]
      },
      {
        title: "Variables",
        lessons: ["Unknowns", "Variables", "Constants", "Expressions", "Equations", "Identity vs Equation", "Parameters", "Substitution"]
      },
      {
        title: "Algebra",
        lessons: ["Simplification", "Factoring", "Expanding", "Polynomial Operations", "Fractions", "Rational Expressions", "Solving Linear Equations", "Quadratic Equations", "Systems of Equations"]
      },
      {
        title: "Functions",
        lessons: ["Why Functions Exist", "Inputs and Outputs", "Domain", "Range", "Function Notation", "Evaluating Functions", "Inverse Functions", "Composite Functions"]
      },
      {
        title: "Coordinate Geometry",
        lessons: ["Cartesian Plane", "Coordinates", "Distance Formula", "Midpoint Formula", "Lines", "Slope", "Intercepts", "Equations of Lines"]
      },
      {
        title: "Graphs of Functions",
        lessons: ["Visualizing Functions", "Linear Functions", "Quadratic Functions", "Polynomial Functions", "Rational Functions", "Transformations"]
      },
      {
        title: "Trigonometry Basics",
        lessons: ["Angles", "Radians vs Degrees", "Right Triangles", "Sine, Cosine, Tangent", "Unit Circle", "Trigonometric Graphs", "Trigonometric Identities"]
      },
      {
        title: "Exponentials and Logarithms",
        lessons: ["Exponential Growth", "The Number e", "Logarithms", "Natural Logarithms", "Properties of Logarithms", "Solving Exponential Equations"]
      }
    ]
  },
  {
    title: "Limits: The Birth of Calculus",
    description: "Understand the fundamental concept that separates calculus from algebra.",
    modules: [
      { title: "The Problem with Algebra", lessons: ["The Problem with Algebra"] },
      { title: "Zeno's Paradoxes", lessons: ["Zeno's Paradoxes"] },
      { title: "Instantaneous Velocity", lessons: ["Instantaneous Velocity"] },
      { title: "What is a Limit?", lessons: ["What is a Limit?"] },
      { title: "Infinite Processes", lessons: ["Infinite Processes"] },
      { title: "Famous Limits", lessons: ["Famous Limits"] },
      { title: "Limit Techniques", lessons: ["Limit Techniques"] },
      { title: "One-sided Limits", lessons: ["One-sided Limits"] },
      { title: "Infinite Limits", lessons: ["Infinite Limits"] },
      { title: "Applications of Limits", lessons: ["Applications of Limits"] }
    ]
  },
  {
    title: "Differential Calculus",
    description: "Analyze rates of change and solve optimization and motion problems.",
    modules: [
      { title: "The Derivative", lessons: ["The Derivative"] },
      { title: "Derivative from First Principles", lessons: ["Derivative from First Principles"] },
      { title: "Derivative Rules", lessons: ["Constant Rule", "Power Rule", "Sum Rule", "Product Rule", "Quotient Rule", "Chain Rule"] },
      { title: "Derivatives of Common Functions", lessons: ["Polynomial", "Exponential", "Logarithmic", "Trigonometric", "Inverse Trigonometric"] },
      { title: "Implicit Differentiation", lessons: ["Implicit Differentiation"] },
      { title: "Higher Derivatives", lessons: ["Higher Derivatives"] },
      { title: "Related Rates", lessons: ["Related Rates"] },
      { title: "Optimization", lessons: ["Optimization"] },
      { title: "Curve Sketching", lessons: ["Curve Sketching"] },
      { title: "Newton's Method", lessons: ["Newton's Method"] }
    ]
  },
  {
    title: "Integral Calculus",
    description: "Measure accumulation, area, volume, and other continuous quantities.",
    modules: [
      { title: "Why Integration Exists", lessons: ["Why Integration Exists"] },
      { title: "Area Under Curves", lessons: ["Area Under Curves"] },
      { title: "Riemann Sums", lessons: ["Riemann Sums"] },
      { title: "Definite Integrals", lessons: ["Definite Integrals"] },
      { title: "Fundamental Theorem of Calculus", lessons: ["Fundamental Theorem of Calculus"] },
      { title: "Indefinite Integrals", lessons: ["Indefinite Integrals"] },
      { title: "Substitution", lessons: ["Substitution"] },
      { title: "Integration by Parts", lessons: ["Integration by Parts"] },
      { title: "Partial Fractions", lessons: ["Partial Fractions"] },
      { title: "Trigonometric Integrals", lessons: ["Trigonometric Integrals"] },
      { title: "Improper Integrals", lessons: ["Improper Integrals"] },
      { title: "Numerical Integration", lessons: ["Numerical Integration"] },
      { title: "Applications of Integration", lessons: ["Area", "Volume", "Arc Length", "Surface Area", "Work", "Fluid Pressure", "Center of Mass"] }
    ]
  },
  {
    title: "Sequences and Series",
    description: "Work with infinite processes and function approximations.",
    modules: [
      { title: "Sequences", lessons: ["Sequences"] },
      { title: "Infinite Series", lessons: ["Infinite Series"] },
      { title: "Convergence", lessons: ["Convergence"] },
      { title: "Convergence Tests", lessons: ["Convergence Tests"] },
      { title: "Power Series", lessons: ["Power Series"] },
      { title: "Taylor Series", lessons: ["Taylor Series"] },
      { title: "Maclaurin Series", lessons: ["Maclaurin Series"] },
      { title: "Applications", lessons: ["Applications"] }
    ]
  },
  {
    title: "Multivariable Calculus",
    description: "Extend calculus to higher dimensions and vector fields.",
    modules: [
      { title: "Vectors", lessons: ["Vectors"] },
      { title: "3D Coordinate Geometry", lessons: ["3D Coordinate Geometry"] },
      { title: "Functions of Several Variables", lessons: ["Functions of Several Variables"] },
      { title: "Partial Derivatives", lessons: ["Partial Derivatives"] },
      { title: "Gradient", lessons: ["Gradient"] },
      { title: "Directional Derivatives", lessons: ["Directional Derivatives"] },
      { title: "Multiple Integrals", lessons: ["Multiple Integrals"] },
      { title: "Line Integrals", lessons: ["Line Integrals"] },
      { title: "Surface Integrals", lessons: ["Surface Integrals"] },
      { title: "Vector Calculus", lessons: ["Divergence", "Curl", "Gradient Theorem", "Green's Theorem", "Stokes' Theorem", "Divergence Theorem"] }
    ]
  },
  {
    title: "Differential Equations",
    description: "Model how physical and natural systems evolve over time.",
    modules: [
      { title: "What is a Differential Equation?", lessons: ["What is a Differential Equation?"] },
      { title: "First-Order Equations", lessons: ["First-Order Equations"] },
      { title: "Separable Equations", lessons: ["Separable Equations"] },
      { title: "Linear Differential Equations", lessons: ["Linear Differential Equations"] },
      { title: "Second-Order Differential Equations", lessons: ["Second-Order Differential Equations"] },
      { title: "Oscillations", lessons: ["Oscillations"] },
      { title: "Exponential Growth and Decay", lessons: ["Exponential Growth and Decay"] },
      { title: "Systems of Differential Equations", lessons: ["Systems of Differential Equations"] },
      { title: "Numerical Methods", lessons: ["Numerical Methods"] }
    ]
  },
  {
    title: "Calculus Applications",
    description: "Apply calculus across science, engineering, economics, graphics, AI, and quantum mechanics.",
    modules: [
      { title: "Mechanics", lessons: ["Mechanics"] },
      { title: "Electricity and Magnetism", lessons: ["Electricity and Magnetism"] },
      { title: "Thermodynamics", lessons: ["Thermodynamics"] },
      { title: "Fluid Mechanics", lessons: ["Fluid Mechanics"] },
      { title: "Economics", lessons: ["Economics"] },
      { title: "Machine Learning", lessons: ["Machine Learning"] },
      { title: "Computer Graphics", lessons: ["Computer Graphics"] },
      { title: "Game Physics", lessons: ["Game Physics"] },
      { title: "Signal Processing", lessons: ["Signal Processing"] },
      { title: "Quantum Mechanics", lessons: ["Quantum Mechanics"] }
    ]
  },
  {
    title: "Mathematical Maturity",
    description: "Develop the rigor and proof techniques needed for advanced mathematics.",
    modules: [
      { title: "Logic and Proof Techniques", lessons: ["Logic and Proof Techniques"] },
      { title: "Set Theory", lessons: ["Set Theory"] },
      { title: "Functions Revisited", lessons: ["Functions Revisited"] },
      { title: "Rigorous Limits", lessons: ["Rigorous Limits (ε–δ Definition)"] },
      { title: "Rigorous Continuity", lessons: ["Rigorous Continuity"] },
      { title: "Rigorous Differentiability", lessons: ["Rigorous Differentiability"] },
      { title: "Rigorous Integration", lessons: ["Rigorous Integration"] },
      { title: "Real Analysis Preview", lessons: ["Real Analysis Preview"] }
    ]
  }
];

async function main() {
  console.log("Starting DB seed process...");
  
  // Find an instructor
  const instructor = await prisma.instructor.findFirst();
  if (!instructor) {
    throw new Error("No instructor found in the database. Run basic seed first.");
  }

  // Create Roadmap
  const roadmap = await prisma.roadmap.create({
    data: {
      title: "Calculus From Scratch",
      description: "A complete progression taking a learner from no prior mathematical background to the doorstep of advanced subjects such as real analysis, machine learning, and quantum mechanics.",
      order: 1,
      language: "en",
      translationGroupId: "calc-roadmap"
    }
  });

  console.log(`Created Roadmap: ${roadmap.title}`);

  // Create RoadmapLevels
  const levels = [
    await prisma.roadmapLevel.create({ data: { title: "Phase 1: Foundations", order: 1, roadmapId: roadmap.id, language: "en", translationGroupId: "calc-roadmap-level-0" } }),
    await prisma.roadmapLevel.create({ data: { title: "Phase 2: Core Calculus", order: 2, roadmapId: roadmap.id, language: "en", translationGroupId: "calc-roadmap-level-1" } }),
    await prisma.roadmapLevel.create({ data: { title: "Phase 3: Advanced Calculus", order: 3, roadmapId: roadmap.id, language: "en", translationGroupId: "calc-roadmap-level-2" } }),
    await prisma.roadmapLevel.create({ data: { title: "Phase 4: Mastery & Applications", order: 4, roadmapId: roadmap.id, language: "en", translationGroupId: "calc-roadmap-level-3" } })
  ];

  // Loop through courses
  for (let c = 0; c < curriculumData.length; c++) {
    const courseData = curriculumData[c];
    
    let totalLessons = 0;
    courseData.modules.forEach(m => totalLessons += m.lessons.length);

    const translationGroupId = `calc-roadmap-course-${c}`;

    const course = await prisma.course.create({
      data: {
        title: courseData.title,
        description: courseData.description,
        status: c === 0 ? "PUBLISHED" : "DRAFT",
        pricingType: "FREE",
        order: c,
        authorId: instructor.id,
        totalChapters: courseData.modules.length,
        totalLessons: totalLessons,
        isSkippable: false,
        difficultyLevel: 1,
        language: "en",
        metadata: JSON.stringify({ translationGroupId })
      }
    });

    // Assign to a level
    let levelId = levels[0].id;
    if (c >= 1 && c <= 3) levelId = levels[1].id;
    if (c >= 4 && c <= 5) levelId = levels[2].id;
    if (c >= 6) levelId = levels[3].id;

    await prisma.roadmapCourse.create({
      data: {
        levelId: levelId,
        courseId: course.id,
        order: c + 1
      }
    });

    console.log(`  - Created Course: ${course.title} with ${totalLessons} total lessons`);

    // Loop through modules (chapters)
    for (let ch = 0; ch < courseData.modules.length; ch++) {
      const moduleData = courseData.modules[ch];

      const chapter = await prisma.chapter.create({
        data: {
          title: moduleData.title,
          order: ch + 1,
          courseId: course.id,
          isSkippable: false,
          difficultyLevel: 1,
          translationGroupId: `calc-course-${c}-chap-${ch}`
        }
      });

      // Loop through lessons
      for (let l = 0; l < moduleData.lessons.length; l++) {
        const lessonTitle = moduleData.lessons[l];
        
        await prisma.lesson.create({
          data: {
            title: lessonTitle,
            order: l + 1,
            chapterId: chapter.id,
            isSkippable: false,
            difficultyLevel: 1,
            translationGroupId: `calc-course-${c}-chap-${ch}-less-${l}`
          }
        });
      }
    }
  }

  console.log("Roadmap seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
