import { prisma } from '../src/lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Seeding demo course and accounts...');

  // 1. Create Default Users
  const superAdminPassword = bcrypt.hashSync('superadmin', 10);
  const adminPassword = bcrypt.hashSync('admin123', 10);

  const superAdmin = await prisma.user.create({
    data: {
      email: 'super@admin.com',
      passwordHash: superAdminPassword,
      role: 'SUPER_ADMIN',
      name: 'Super Admin',
    }
  });
  console.log('Created SUPER_ADMIN (super@admin.com / superadmin)');

  const admin = await prisma.user.create({
    data: {
      email: 'admin@admin.com',
      passwordHash: adminPassword,
      role: 'ADMIN',
      name: 'Local Admin',
    }
  });
  console.log('Created ADMIN (admin@admin.com / admin123)');

  // 2. Create a Course authored by Super Admin
  const course = await prisma.course.create({
    data: {
      title: 'Interactive Mathematics & Physics',
      description: 'Master the fundamental concepts of waves, algebra, and spatial reasoning through interactive play.',
      language: 'en',
      authorId: superAdmin.id,
      status: 'PUBLISHED',
      pricingType: 'FREE',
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
                  isPreview: true, // Mark first lesson as free trial preview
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
                  title: '3. Spatial Waves & Vectors in 3D',
                  order: 3,
                  content: '## Advanced 3D Engine\n\nMathematics isn\'t just lines on a graph. To understand physics, we must understand 3D space.\n\nOur advanced 3D Engine dynamically parses mathematical strings (like `$z = \\sin(x - t) + \\cos(y - t)$`) into undulating 3D meshes in real-time at 24 FPS!\n\nIt also supports dynamic Vectors and Points that track along with the math.\n\n**Goal:** Press the **Play** button on the Time (t) slider to watch the 3D surface ripple like a water wave, while the tracking vector accurately traces the spatial coordinates!',
                  sandboxConfigJson: JSON.stringify({
                    playgroundType: '3D_MATH',
                    variables: [
                      { id: 't', value: 0, min: 0, max: 20, step: 0.1 },
                      { id: 'amp', value: 1.5, min: 0.1, max: 3, step: 0.1 }
                    ],
                    functions3d: [
                      { id: 'f1', expr: 'amp * (sin(x - t) + cos(y - t))', color: '#0070f3', opacity: 0.8 }
                    ],
                    points3d: [
                      { id: 'p1', xExpr: 'cos(t)*3', yExpr: 'amp * (sin(cos(t)*3 - t) + cos(sin(t)*3 - t))', zExpr: 'sin(t)*3', color: '#ff0000', label: 'P(t)' }
                    ],
                    vectors3d: [
                      { id: 'v1', startX: '0', startY: '-2', startZ: '0', endX: 'cos(t)*3', endY: 'amp * (sin(cos(t)*3 - t) + cos(sin(t)*3 - t))', endZ: 'sin(t)*3', color: '#16a34a', label: 'v(t)' }
                    ],
                    tools: [
                      { id: 'tool_time', type: 'PLAYBACK', targetVariableId: 't', label: 'Time (t)', speed: 0.1 },
                      { id: 'tool_amp', type: 'SLIDER', targetVariableId: 'amp', label: 'Wave Amplitude' }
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
                },
                {
                  title: '6. Advanced Features Showcase',
                  order: 6,
                  content: '## Advanced Sandbox Features\n\nThis sandbox demonstrates the new advanced engine capabilities:\n\n- **Live Equations:** The text you are reading right now calculates live variables! The radius of the blue circle is **{{ r }}**, which means the Area is exactly **{{ pi * r^2 }}**. Move the radius slider and watch these numbers change in real time!\n- **Playback Animation:** Press the **Play** button on the Time variable (`t`) to see the red particle continuously revolve around the circle at 30 FPS.\n- **Highlights:** Notice the perfectly mapped green rectangle in the first quadrant, rendering via the `HIGHLIGHTS` config.\n- **Canvas Text:** Look directly at the graph! A dynamic label calculates the area.\n\n**Goal:** Turn on the playback, drag the radius slider, and observe how the engine beautifully updates the text, graph, points, and labels all at once.',
                  sandboxConfigJson: JSON.stringify({
                    playgroundType: '2D_MATH',
                    domain: [-10, 10],
                    showGrid: true,
                    variables: [
                      { id: 't', value: 0, min: 0, max: 6.28 },
                      { id: 'r', value: 5, min: 1, max: 9 }
                    ],
                    functions: [
                      { id: 'circle_top', expr: 'sqrt(r^2 - x^2)', color: '#0070f3' },
                      { id: 'circle_bot', expr: '-sqrt(r^2 - x^2)', color: '#0070f3' }
                    ],
                    points: [
                      { id: 'particle', xExpr: 'r * cos(t)', yExpr: 'r * sin(t)', color: '#ef4444', showGuides: true }
                    ],
                    highlights: [
                      { id: 'h1', type: 'RECT', xDomain: [0, 9], yDomain: [0, 9], color: 'rgba(34, 197, 94, 0.1)' }
                    ],
                    texts: [
                      { id: 'canvas_label', text: 'Area = {{ pi * r^2 }}', x: -4, y: 8, color: 'var(--text-primary)' },
                      { id: 'particle_label', text: 'p=({{ r * cos(t) }}, {{ r * sin(t) }})', x: 2, y: -8, color: '#ef4444' }
                    ],
                    tools: [
                      { id: 't1', type: 'PLAYBACK', targetVariableId: 't', label: 'Time (t)', speed: 0.05 },
                      { id: 't2', type: 'SLIDER', targetVariableId: 'r', label: 'Radius (r)' }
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
