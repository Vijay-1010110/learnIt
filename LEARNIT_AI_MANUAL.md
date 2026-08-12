# LearnIt: AI Agent Manual

This manual is written for AI Assistants (like Claude, Cursor, or Gemini) to understand how to interact with the LearnIt platform's database via the **Model Context Protocol (MCP)**.

## 1. System Architecture
LearnIt is an interactive educational platform built on Next.js 15, Prisma (SQLite), and React Three Fiber.
The core of the platform is the **Dynamic Sandbox Engine**, which allows users to interact with mathematical and physics concepts using sliders and draggable points.

### Curriculum Structure
- **Course**: The top-level container (e.g., "Physics 101").
- **Chapter**: A thematic grouping within a course (e.g., "Kinematics").
- **Lesson (Slide)**: A single page containing Theory (Markdown/KaTeX) and an Interactive Sandbox (JSON Config).

## 2. Using the MCP Tools
You can use the following MCP tools to build a curriculum directly into the database:
1. `list_curriculum`: See the existing database structure.
2. `create_course`: Returns a `courseId`.
3. `create_chapter`: Use the `courseId` to add a chapter. Returns a `chapterId`.
4. `create_lesson`: Use the `chapterId` to add a blank slide. Returns a `lessonId`.
5. `update_lesson_config`: Use the `lessonId` to inject the theory and the JSON sandbox config.

## 3. Writing the Sandbox Config (JSON Schema)
When calling `update_lesson_config`, the `sandboxConfigJson` argument MUST be a valid stringified JSON object following this schema.

### Supported playgroundTypes
Currently, the engine supports two playground types:
- `"2D_MATH"` (Uses Recharts for 2D Cartesian graphing)
- `"3D_PHYSICS"` (Uses React Three Fiber for 3D physics rendering)

### Supported graphTypes (For 2D_MATH)
- `"SINE"` (Requires variables: `freq`, `amp`)
- `"PARABOLA"` (Requires variable: `x_pos`)

### Supported variables (For 3D_PHYSICS)
- Requires variables: `rotX`, `rotY`, `rotZ`

### Example: Building a 2D Calculus Limit Slide
Here is the JSON config to build an interactive Parabola with a Secant Line approaching a Tangent. It uses `functions` for equations, `regions` for shading, and `points` for annotations.
```json
{
  "playgroundType": "2D_MATH",
  "domain": [-1, 5],
  "variables": [
    { "id": "x1", "value": 1, "min": -1, "max": 4 },
    { "id": "gap", "value": 3, "min": 0.001, "max": 4 }
  ],
  "functions": [
    { "id": "parabola", "expr": "x^2", "color": "#0070f3" },
    { "id": "secant", "expr": "(((x1+gap)^2 - x1^2) / gap) * (x - x1) + x1^2", "color": "#f5a623" }
  ],
  "regions": [
    { "id": "r1", "topFunctionId": "parabola", "bottomFunctionId": "secant", "fill": "rgba(245, 166, 35, 0.2)" }
  ],
  "points": [
    { "id": "p1", "xExpr": "x1", "yExpr": "x1^2", "label": "x₁", "color": "#f5a623", "showGuides": true },
    { "id": "p2", "xExpr": "x1 + gap", "yExpr": "(x1 + gap)^2", "label": "x₂", "color": "#f5a623", "showGuides": true }
  ],
  "tools": [
    { "id": "t1", "type": "SLIDER", "targetVariableId": "gap", "label": "Decrease Gap" }
  ]
}
```

### Example: Building a 3D Rotation Slide
Here is the JSON config to build an interactive 3D Cube.
```json
{
  "playgroundType": "3D_PHYSICS",
  "variables": [
    { "id": "rotX", "value": 0, "min": 0, "max": 6.28 },
    { "id": "rotY", "value": 0, "min": 0, "max": 6.28 },
    { "id": "rotZ", "value": 0, "min": 0, "max": 6.28 }
  ],
  "tools": [
    { "id": "t4", "type": "SLIDER", "targetVariableId": "rotX", "label": "Rotate X" },
    { "id": "t5", "type": "SLIDER", "targetVariableId": "rotY", "label": "Rotate Y" },
    { "id": "t6", "type": "SLIDER", "targetVariableId": "rotZ", "label": "Rotate Z" }
  ]
}
```

## 4. Theory Markdown
The `content` field in `update_lesson_config` supports GitHub Flavored Markdown and KaTeX math equations.
- **Block Math Syntax:** When using `$$`, the tags MUST be placed on entirely separate lines from the equation:
  ```markdown
  $$
  equation
  $$
  ```
  Never write `$$ equation $$` on a single line or inline inside paragraphs.
- Keep equations visually isolated with double line breaks before and after for scannability.

**Agent Directive:** When the user asks you to "build a course on [Topic]", use the tools in sequence to generate the Course, Chapters, and Lessons, and inject high-quality Markdown and JSON configurations for the user to instantly view on the platform.
