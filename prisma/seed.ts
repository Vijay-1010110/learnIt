import { prisma } from '../src/lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Seeding demo course and accounts...');

  // 1. Create Default Users
  const superAdminPassword = bcrypt.hashSync('superadmin', 10);
  const adminPassword = bcrypt.hashSync('admin123', 10);

  const superAdmin = await prisma.superAdmin.upsert({
    where: { email: 'super@admin.com' },
    update: {},
    create: {
      email: 'super@admin.com',
      passwordHash: superAdminPassword,
      name: 'Super Admin',
    }
  });
  console.log('Created SuperAdmin (super@admin.com / superadmin)');

  const instructor = await prisma.instructor.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      passwordHash: adminPassword,
      name: 'Local Admin (Instructor)',
      profile: {
        create: {
          bio: 'Passionate math and physics teacher.',
          expertiseArea: 'STEM',
          localRepoAccessPoint: '/local/drafts/admin',
          permissionsJson: JSON.stringify({ canPublish: true, canReview: true })
        }
      }
    }
  });
  console.log('Created Instructor (admin@admin.com / admin123)');

  const student = await prisma.user.upsert({
    where: { email: 'student@learnit.com' },
    update: {},
    create: {
      email: 'student@learnit.com',
      passwordHash: bcrypt.hashSync('student123', 10),
      name: 'Demo Student',
      profile: {
        create: {
          bio: 'Lifelong learner.',
          globalLearningScore: 150,
          streakDays: 3
        }
      }
    }
  });
  console.log('Created Student (student@learnit.com / student123)');

  // 2. Create a Roadmap -> Course -> Chapter -> Lesson -> Slide
  const roadmap = await prisma.roadmap.create({
    data: {
      title: 'Foundations of Science',
      description: 'Master the core concepts of math, physics, and computer science.',
      order: 1,
      levels: {
        create: [
          {
            title: 'Level 1: Core Physics',
            order: 1,
            courses: {
              create: [
                {
                  order: 1,
                  course: {
                    create: {
            title: 'Interactive Mathematics & Physics',
            description: 'Master the fundamental concepts of waves, algebra, and spatial reasoning through interactive play.',
            language: 'en',
            authorId: instructor.id,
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
                        title: '1. Basic Functions',
                        order: 1,
                        slides: {
                          create: [
                            {
                              title: 'The Sine Wave',
                              order: 1,
                              isPreview: true,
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
                              title: 'The Parabola',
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
                                points: [
                                  { id: 'p1', xExpr: 'x_pos', yExpr: 'x_pos^2', label: 'p', color: '#ef4444', showGuides: true }
                                ],
                                tools: [
                                  { id: 't3', type: 'SLIDER', targetVariableId: 'x_pos', label: 'Pointer X Position' }
                                ]
                              })
                            }
                          ]
                        }
                      },
                      {
                        title: '2. Spatial Waves & Transformations',
                        order: 2,
                        slides: {
                          create: [
                            {
                              title: 'Spatial Waves & Vectors in 3D',
                              order: 1,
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
                              title: 'Linear Algebra: Shear',
                              order: 2,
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
                              title: '3D Mathematical Shapes',
                              order: 3,
                              content: '## Exploring 3D Surfaces\n\nOur 3D engine can render complex mathematical surfaces seamlessly.\n\nHere we visualize a **Hyperbolic Paraboloid** (often called a saddle shape). It is defined by the equation:\n\n$$ z = \\frac{x^2}{a} - \\frac{y^2}{b} $$\n\n**Goal:** Modify the $a$ and $b$ denominators using the sliders to stretch and compress the saddle shape in 3D space. You can also rotate the camera with your mouse to view the saddle from any angle!',
                              sandboxConfigJson: JSON.stringify({
                                playgroundType: '3D_MATH',
                                variables: [
                                  { id: 'a', value: 10, min: 1, max: 20 },
                                  { id: 'b', value: 10, min: 1, max: 20 }
                                ],
                                functions3d: [
                                  { id: 'f1', expr: '(x^2 / a) - (y^2 / b)', color: '#16a34a', opacity: 0.9 }
                                ],
                                tools: [
                                  { id: 't1', type: 'SLIDER', targetVariableId: 'a', label: 'Denominator (a)' },
                                  { id: 't2', type: 'SLIDER', targetVariableId: 'b', label: 'Denominator (b)' }
                                ]
                              })
                            }
                          ]
                        }
                      },
                      {
                        title: '3. Advanced Calculus & Algebra',
                        order: 3,
                        slides: {
                          create: [
                            {
                              title: 'Calculus: The Limit',
                              order: 1,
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
                              title: 'Determinant Visualization',
                              order: 2,
                              content: '## Determinant of a 2x2 Matrix\n\n[SANDBOX]\n\nThe determinant of a 2x2 matrix represents the scaling factor of the linear transformation described by the matrix. Geometrically, it is the area of the parallelogram spanned by the transformed basis vectors $\\hat{i}$ and $\\hat{j}$.\n\nMatrix $M = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$\n\n**Determinant = $ad - bc$ = {{ (a*d) - (b*c) }}**\n\n**Goal:** Use the sliders to change the matrix values $a, b, c, d$. The green region represents a 1x1 square that is transformed by the matrix into a parallelogram. Notice how its area matches the determinant!',
                              sandboxConfigJson: JSON.stringify({
                                playgroundType: '2D_MATH',
                                layout: { width: '45%', float: 'right' },
                                domain: [-5, 5],
                                showGrid: true,
                                variables: [
                                  { id: 'a', value: 2, min: -3, max: 3 },
                                  { id: 'b', value: 1, min: -3, max: 3 },
                                  { id: 'c', value: 0.5, min: -3, max: 3 },
                                  { id: 'd', value: 2, min: -3, max: 3 }
                                ],
                                transformMatrix: ['a', 'b', 'c', 'd'],
                                points: [
                                  { id: 'p1', xExpr: '1', yExpr: '0', label: 'i', color: '#ef4444', showGuides: false },
                                  { id: 'p2', xExpr: '0', yExpr: '1', label: 'j', color: '#3b82f6', showGuides: false }
                                ],
                                highlights: [
                                  { id: 'h1', type: 'RECT', xDomain: [0, 1], yDomain: [0, 1], color: 'rgba(34, 197, 94, 0.4)' }
                                ],
                                texts: [
                                  { id: 'det_label', text: 'Area = {{ (a*d) - (b*c) }}', x: 0.5, y: 0.5, color: '#000' }
                                ],
                                tools: [
                                  { id: 't1', type: 'SLIDER', targetVariableId: 'a', label: 'Matrix [a]' },
                                  { id: 't2', type: 'SLIDER', targetVariableId: 'b', label: 'Matrix [b]' },
                                  { id: 't3', type: 'SLIDER', targetVariableId: 'c', label: 'Matrix [c]' },
                                  { id: 't4', type: 'SLIDER', targetVariableId: 'd', label: 'Matrix [d]' }
                                ]
                              })
                            },
                            {
                              title: 'Area Under the Curve',
                              order: 3,
                              content: '## The Definite Integral\n\nIn Calculus, the definite integral of a function represents the signed area between the function\'s curve and the x-axis over a specific interval $[A, B]$.\n\n$$ \\int_{A}^{B} (\\sin(x) + 2) \\,dx $$\n\n**Goal:** Use the sliders to change the bounds of integration ($A$ and $B$). The blue shaded region perfectly visualizes the area under the curve between those bounds, bounded dynamically by our Math Engine!',
                              sandboxConfigJson: JSON.stringify({
                                playgroundType: '2D_MATH',
                                domain: [-2, 10],
                                showGrid: true,
                                variables: [
                                  { id: 'A', value: 1, min: 0, max: 8 },
                                  { id: 'B', value: 6, min: 0, max: 8 }
                                ],
                                functions: [
                                  { id: 'f_base', expr: 'sin(x) + 2', color: '#0070f3' },
                                  { id: 'f_top', expr: '(x > A) * (x < B) * (sin(x) + 2)', color: 'transparent' },
                                  { id: 'f_bot', expr: '0', color: 'transparent' }
                                ],
                                regions: [
                                  { id: 'r1', topFunctionId: 'f_top', bottomFunctionId: 'f_bot', fill: 'rgba(0, 112, 243, 0.3)' }
                                ],
                                points: [
                                  { id: 'pA', xExpr: 'A', yExpr: '0', label: 'A', color: '#ef4444', showGuides: true },
                                  { id: 'pB', xExpr: 'B', yExpr: '0', label: 'B', color: '#ef4444', showGuides: true }
                                ],
                                tools: [
                                  { id: 't1', type: 'SLIDER', targetVariableId: 'A', label: 'Bound A' },
                                  { id: 't2', type: 'SLIDER', targetVariableId: 'B', label: 'Bound B' }
                                ]
                              })
                            },
                            {
                              title: 'Advanced Features Showcase',
                              order: 4,
                              content: '## Advanced Sandbox Features\n\nThis sandbox demonstrates the new advanced engine capabilities:\n\n- **Live Equations:** The text you are reading right now calculates live variables! The radius of the blue circle is **{{ r }}**, which means the Area is exactly **{{ pi * r^2 }}**. Move the radius slider and watch these numbers change in real time!\n- **New Tools:** We now support Toggles, Text Inputs, and Action Buttons! Try typing a message, toggling the circle visibility, or clicking the increment button.\n- **Playback Animation:** Press the **Play** button on the Time variable (`t`) to see the red particle continuously revolve around the circle at 30 FPS.\n- **Highlights & Canvas Text:** Notice the perfectly mapped green rectangle in the first quadrant, and the dynamic text directly on the graph!\n\n**Goal:** Play with the new Math Tools below and observe how they instantly interact with the engine.',
                              sandboxConfigJson: JSON.stringify({
                                playgroundType: '2D_MATH',
                                domain: [-10, 10],
                                showGrid: true,
                                variables: [
                                  { id: 't', value: 0, min: 0, max: 6.28 },
                                  { id: 'r', value: 5, min: 1, max: 9 },
                                  { id: 'showCircle', value: true },
                                  { id: 'msg', value: 'Hello Math!' }
                                ],
                                functions: [
                                  { id: 'circle_top', expr: 'showCircle * sqrt(r^2 - x^2)', color: '#0070f3' },
                                  { id: 'circle_bot', expr: 'showCircle * -sqrt(r^2 - x^2)', color: '#0070f3' }
                                ],
                                points: [
                                  { id: 'particle', xExpr: 'showCircle * (r * cos(t))', yExpr: 'showCircle * (r * sin(t))', color: '#ef4444', showGuides: true }
                                ],
                                highlights: [
                                  { id: 'h1', type: 'RECT', xDomain: [0, 9], yDomain: [0, 9], color: 'rgba(34, 197, 94, 0.1)' }
                                ],
                                texts: [
                                  { id: 'canvas_label', text: 'Area = {{ pi * r^2 }}', x: -4, y: 8, color: 'var(--text-primary)' },
                                  { id: 'particle_label', text: 'p=({{ r * cos(t) }}, {{ r * sin(t) }})', x: 2, y: -8, color: '#ef4444' },
                                  { id: 'user_msg', text: '{{ msg }}', x: -8, y: -8, color: '#f5a623' }
                                ],
                                tools: [
                                  { id: 't_toggle', type: 'TOGGLE', targetVariableId: 'showCircle', label: 'Show Circle Engine' },
                                  { id: 't_text', type: 'TEXT_INPUT', targetVariableId: 'msg', label: 'Custom Message' },
                                  { id: 't_btn', type: 'BUTTON', actionExpr: 'r = min(r + 1, 9)', label: '+1 Radius Button' },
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
              ]
            }
                    }
                  }
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Successfully seeded database with Roadmap ID:', roadmap.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
