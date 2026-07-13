import { prisma } from '../src/lib/prisma';

async function main() {
  console.log('Seeding demo course...');

  // 1. Create a Course
  const course = await prisma.course.create({
    data: {
      title: 'Interactive Mathematics & Physics',
      description: 'Master the fundamental concepts of waves, algebra, and spatial reasoning through interactive play.',
      language: 'en',
      chapters: {
        create: [
          {
            title: 'Foundations of Motion',
            order: 1,
            lessons: {
              create: [
                {
                  title: '1. The Sine Wave',
                  order: 1,
                  content: '## Understanding Sine Waves\n\nA sine wave is a mathematical curve that describes a smooth periodic oscillation. It occurs naturally in many areas of physics, including sound waves, light waves, and alternating current.\n\nThe general equation is:\n$$y(t) = A \\sin(2 \\pi f t)$$\n\n- $A$ represents **Amplitude** (how tall the wave is).\n- $f$ represents **Frequency** (how tightly packed the waves are).\n\n**Goal:** Use the sliders below to see how modifying Amplitude and Frequency physically changes the wave.',
                    sandboxConfigJson: JSON.stringify({
                      playgroundType: '2D_MATH',
                      domain: [0, 12.5],
                      functions: [
                        { id: 'f1', expr: 'amp * sin(freq * x)', color: '#0070f3' },
                        { id: 'f2', expr: '0', color: 'transparent' }
                      ],
                      regions: [
                        { id: 'r1', topFunctionId: 'f1', bottomFunctionId: 'f2', fill: 'rgba(0, 112, 243, 0.2)' }
                      ],
                      variables: [
                        { id: 'freq', value: 1, min: 0.1, max: 5 },
                        { id: 'amp', value: 1, min: 0.1, max: 4 }
                      ],
                      tools: [
                        { id: 't1', type: 'SLIDER', targetVariableId: 'freq', label: 'Frequency (Hz)' },
                        { id: 't2', type: 'SLIDER', targetVariableId: 'amp', label: 'Amplitude' }
                      ]
                    })
                },
                {
                  title: '2. The Parabola',
                  order: 2,
                  content: '## The Parabola ($y = x^2$)\n\nA parabola is a U-shaped curve that is formed by the equation $y = x^2$. It is incredibly important in physics because any object thrown into the air under the influence of gravity follows a parabolic trajectory.\n\n$$f(x) = x^2$$\n\n**Goal:** Use the slider to move the pointer along the X-axis. Watch how the Y value squares exponentially as you move further away from zero.',
                    sandboxConfigJson: JSON.stringify({
                      playgroundType: '2D_MATH',
                      domain: [-4, 4],
                      functions: [
                        { id: 'f1', expr: 'x^2', color: '#0070f3' }
                      ],
                      variables: [
                        { id: 'x_pos', value: 0, min: -3, max: 3 }
                      ],
                      tools: [
                        { id: 't3', type: 'SLIDER', targetVariableId: 'x_pos', label: 'Pointer X Position' }
                      ]
                    })
                },
                {
                  title: '3. Spatial Rotation in 3D',
                  order: 3,
                  content: '## 3D Spatial Reasoning\n\nMathematics isn\'t just lines on a graph. To understand physics, we must understand 3D space.\n\nEuler angles allow us to rotate a 3D object around the X, Y, and Z axes. \n\n**Goal:** Use the sliders to rotate the cube. Can you visualize how changing the X rotation differs from the Y rotation?',
                  sandboxConfigJson: JSON.stringify({
                    playgroundType: '3D_PHYSICS',
                    variables: [
                      { id: 'rotX', value: 0, min: 0, max: 6.28 },
                      { id: 'rotY', value: 0, min: 0, max: 6.28 },
                      { id: 'rotZ', value: 0, min: 0, max: 6.28 }
                    ],
                    tools: [
                      { id: 't4', type: 'SLIDER', targetVariableId: 'rotX', label: 'Rotate X' },
                      { id: 't5', type: 'SLIDER', targetVariableId: 'rotY', label: 'Rotate Y' },
                      { id: 't6', type: 'SLIDER', targetVariableId: 'rotZ', label: 'Rotate Z' }
                    ]
                  })
                },
                {
                  title: '4. Calculus: The Limit',
                  order: 4,
                  content: '## Derivatives and Limits\n\nIn Calculus, a **secant line** intersects a curve at two points. As the distance (the gap) between those two points approaches zero, the secant line becomes a **tangent line**, which touches the curve at exactly one point.\n\nThis is the fundamental definition of a derivative! Drag the "Decrease Gap" slider towards zero to watch the secant line perfectly align itself as the tangent.',
                  sandboxConfigJson: JSON.stringify({
                    playgroundType: '2D_MATH',
                    domain: [-1, 5],
                    variables: [
                      { id: 'x1', value: 1, min: -1, max: 4 },
                      { id: 'gap', value: 3, min: 0.001, max: 4 }
                    ],
                    functions: [
                      { id: 'parabola', expr: 'x^2', color: '#0070f3' },
                      { id: 'secant', expr: '(((x1+gap)^2 - x1^2) / gap) * (x - x1) + x1^2', color: '#f5a623' }
                    ],
                    points: [
                      { id: 'p1', xExpr: 'x1', yExpr: 'x1^2', xLabel: 'x₁', yLabel: 'y₁', color: '#f5a623', showGuides: true },
                      { id: 'p2', xExpr: 'x1 + gap', yExpr: '(x1 + gap)^2', xLabel: 'x₂', yLabel: 'y₂', color: '#f5a623', showGuides: true }
                    ],
                    tools: [
                      { id: 't7', type: 'SLIDER', targetVariableId: 'gap', label: 'Decrease Gap' }
                    ]
                  })
                },
                {
                  title: '5. Linear Algebra: Shear',
                  order: 5,
                  content: '## Linear Transformations\n\nIn Linear Algebra, a transformation is a function that moves vectors through space while keeping grid lines parallel and evenly spaced.\n\nA **shear** transformation pushes the space along one axis. It is defined by the matrix:\n$$ \\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix} $$\n\nWhere $k$ is the shear factor.\n\n**Goal:** Drag the "Shear (X)" slider to change the value of $k$ and visually witness how the transformation maps the entire 2D space!',
                  sandboxConfigJson: JSON.stringify({
                    playgroundType: '2D_MATH',
                    domain: [-5, 5],
                    showGrid: true,
                    variables: [
                      { id: 'k', value: 0, min: -2, max: 2 }
                    ],
                    transformMatrix: ['1', '0', 'k', '1'],
                    functions: [
                      { id: 'f1', expr: 'x', color: '#0070f3' }
                    ],
                    points: [
                      { id: 'p1', xExpr: '1', yExpr: '1', label: 'v', color: '#f5a623', showGuides: true }
                    ],
                    tools: [
                      { id: 't1', type: 'SLIDER', targetVariableId: 'k', label: 'Shear (X)' }
                    ]
                  })
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Successfully seeded database with Course ID:', course.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
