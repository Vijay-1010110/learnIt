# LearnIt Agent Rules

<!-- BEGIN:sandbox-versioning-rules -->
## Sandbox Engine Versioning Rules
CRITICAL RULE: When making structural changes, optimizations, or removing properties from the Sandbox Engine (`MathGraph2D`, `PhysicsGraph3D`, `SandboxTools`), you MUST NOT break older courses that rely on legacy JSON config schemas.

You MUST follow the **Adapter Pattern** pipeline:
1. **Minor Changes (additions):** Use fallback defaults in the React components (e.g., `const color = config.color ?? 'defaultColor'`). Do not increment versions.
2. **Major Changes (breaking):** 
   - Update `SandboxConfigLatest` in `src/types/sandbox.ts`.
   - Increment `CURRENT_SCHEMA_VERSION` in `src/components/sandbox/migrations.ts`.
   - Write a new migration function (e.g., `migrateV1toV2()`) inside `migrations.ts` that safely transforms the old JSON into the new structure.
   - Execute the migration inside the `migrateSandboxConfig()` function pipeline.

NEVER write database migration scripts to mutate historical `sandboxConfigJson` records unless explicitly asked by the user. Always handle migrations dynamically on the frontend via `migrations.ts`.
<!-- END:sandbox-versioning-rules -->

<!-- BEGIN:handoff-context -->
## Current State & Handoff Context (Read Before Coding)
- **Database/Auth:** Fully functional. Free courses require explicit enrollment (via UI button) before progress is saved. Pro/Admins have auto-enroll flows.
- **Frontend UI:** Next.js Server Components extensively cache UI. Use `export const dynamic = 'force-dynamic'` if dealing with dynamic enrollment/progress states.
- **MCP Server:** (`scripts/mcp_server.ts`) is fully active. It includes a `initialize_learnit_context` tool that connected AI clients MUST run. This tool serves `docs/mcp_system_prompt.md` to the AI, feeding it the Feature Request Framework.
- **Visual Engines:** The V2 schema supports `responsiveLayout`. If an AI asks for a feature that doesn't exist, build it as a React component and update the V2 schema, DO NOT break V1 fallback.
- **Action Items:** Review `progress_journal.md` and `project_summary.md` in the brain artifacts directory before undertaking new epics.
- **Input Constraints:** ALWAYS strictly lock the input domain for text fields (e.g., using `type="number"`, `inputMode="decimal"`, and `pattern="[0-9]*"`) when the expected input is purely numeric. This ensures mobile numeric keyboards trigger correctly and prevents invalid string inputs from breaking math evaluators.
<!-- END:handoff-context -->

<!-- BEGIN:sandbox-catalog-rules -->
## Sandbox Catalog Maintenance
CRITICAL RULE: We maintain a centralized catalog of all visual engines, SVG objects, and media assets in `docs/sandbox_catalog.md`. 
Whenever you build a new Playground Engine, add a new SVG component to `src/components/sandbox/assets`, or upload a new media asset (WebM/SVG/GIF) to `public/assets/interactives`, you **MUST** update `docs/sandbox_catalog.md` to document the new capability so other AI agents (like the Deep Research AI) know it exists.
<!-- END:sandbox-catalog-rules -->

<!-- BEGIN:course-creation-rules -->
## Course Creation & Localization Rules
CRITICAL RULE: When writing scripts, creating courses, or generating slide markdown, you MUST obey the localization and translation guidelines defined in `docs/translation_rules.md`.
Key points include:
1. Always generate localized versions (e.g. Hindi) simultaneously with English content and link them using `translationGroupId`.
2. Use modern, conversational vocabulary (Hinglish) instead of archaic words (e.g., use "interactive" directly).
3. Introduce complex scientific/mathematical terms with their English equivalent in parentheses exactly once per chapter (e.g. `अवकलन (Derivative)`).
4. **Global Conventions:** Do NOT use American-centric terminology or measurements (e.g., miles, gallons, gas). Always use universally understood global terms (e.g., km, kg, fuel, liters) to ensure the content is globally accessible.
<!-- END:course-creation-rules -->

<!-- BEGIN:learning-philosophy-rules -->
## Learning Philosophy & Course Design Specification
CRITICAL RULE: This platform is built upon a very specific teaching philosophy. Before you create, edit, or propose any educational content (courses, chapters, lessons, slides, interactive sandboxes, quizzes, or scripts), you MUST first read `docs/learning_philosophy.md` and `docs/learning_curve_progression.md`.
1. You must apply these core principles (e.g. Curiosity Before Information, Reality Before Mathematics, Visual Thinking) in every piece of content.
2. **Terminology & Progression Audit**: Strictly obey the allowed vs forbidden terminology and approved everyday physical metaphors defined in `docs/learning_curve_progression.md` for each course and level.
3. If you are generating a slide or lesson, verify that it adheres to the "LearnIt Explanation Framework" and the "Slide Design Principles" before presenting it to the user.
<!-- END:learning-philosophy-rules -->

<!-- BEGIN:svg-visual-rules -->
## SVG & Visual Generation Rules
CRITICAL RULE: Every time you generate a visual, use text within a visual, create static images, or design SVGs, you MUST double-check for text overlap, overflow, and layout alignment.
- Account for variable character widths, especially when using monospace or wide sans-serif fonts.
- Ensure bounding boxes, background pills, and UI shapes are wide enough to accommodate the text they contain.
- If necessary, run coordinate math to verify text will not intersect other shapes or get clipped by the viewBox.
<!-- END:svg-visual-rules -->

<!-- BEGIN:math-scannability-rules -->
## Math Formatting & Scannability
CRITICAL RULE: When writing explanations or feedback containing math expressions in markdown:
- **Avoid Inline Math:** DO NOT embed equations or formulas inline within paragraphs if they contain fractions, variables, or complex operations (e.g., `$\\frac{2x}{2} = 5$`). It destroys scannability and readability.
- **Use Block Math:** ALWAYS break equations out into their own lines using the block math syntax `$$ ... $$` so they are visually isolated.
- **Block Math Syntax:** When using `$$`, the tags MUST be placed on entirely separate lines from the equation (e.g. `$$\n 2x = 6 \n$$`). If written on a single line (`$$ 2x = 6 $$`), the markdown parser will incorrectly treat it as inline math wrapped in a paragraph, which breaks global CSS styling.
- **Provide Context:** Give proper spacing before and after the math blocks so users can quickly recognize the mathematical steps at first glance.
<!-- END:math-scannability-rules -->

<!-- BEGIN:interactive-storytelling-rules -->
## Interactive Narrative & Visual Context
CRITICAL RULE: When writing markdown text that accompanies an interactive sandbox (e.g. `getLessonConfig` text), NEVER write sparse, one-sentence instructions.
- **Connect Text to Visuals:** Explicitly draw the user's attention to the visual elements (e.g., "Notice the 4 extra weights sitting on top of the boxes on the left?").
- **Explain the 'Why':** Explain exactly *why* the user is about to take an action before they click the button. The text and visual must work together to tell a cohesive story.
<!-- END:interactive-storytelling-rules -->

<!-- BEGIN:svg-math-process-rules -->
## Multi-line Mathematical Process in SVGs
CRITICAL RULE: When demonstrating mathematical operations (like subtracting or dividing both sides) inside an SVG visual, DO NOT simply swap the old equation with the new equation.
- **Show the Work:** Build a multi-line SVG that shows: (1) the original equation, (2) the operation occurring on both sides (e.g., `-4` highlighted in a distinct color like red `#ef4444`), (3) a horizontal divider line, and (4) the final result.
- **Alignment:** Use `xml:space="preserve"` and precise `x` coordinates (often utilizing `text-anchor="middle"`) to ensure variables, operators, and constants are perfectly aligned in columns, simulating a textbook calculation.
<!-- END:svg-math-process-rules -->

<!-- BEGIN:sandbox-ui-state-rules -->
## Sandbox Button State Management
CRITICAL RULE: Action buttons (e.g., "Subtract 4", "Divide by 2") in the interactive sandboxes MUST NOT remain visible after the user has clicked them and advanced the state.
- **Use visibleWhen:** Always attach a `visibleWhen` binding (e.g., `visibleWhen: "step == 0"`) to tools so they disappear elegantly once their action is completed, keeping the UI clean and preventing confusion.
<!-- END:sandbox-ui-state-rules -->

<!-- BEGIN:visual-storytelling-rules -->
## Visual Storytelling & Self-Explanatory Visuals
CRITICAL RULE: Rely less on dense, descriptive text in the markdown/lesson body. The interactive visual itself must tell half the story.
- **Self-Explanatory:** Users should be able to understand the core concept and what they need to do simply by looking at the visual layout and available buttons.
- **Minimal Text:** Use text to set the stage and point out subtle details, but avoid over-explaining what the user is already seeing in the SVG sandbox.
<!-- END:visual-storytelling-rules -->

<!-- BEGIN:content-formatting-scannability-rules -->
## Mandatory Content Formatting & Paragraph Scannability
CRITICAL RULE: Every single time you create, edit, or seed any lesson, chapter, or slide, you MUST enforce strict formatting, paragraph spacing, and line break hygiene:
1. **No Walls of Text:** NEVER throw multiple thoughts or long explanations into a single dense paragraph. Break text into short 1–2 sentence blocks with clean double line breaks (`\n\n`).
2. **Scannability First:** Use bullet points, bold key terms (e.g., **Substitution**, **Intersection**), and clear action instructions for interactive controls.
3. **Accurate Tool Prompts:** ALWAYS verify that markdown instructions match the exact active UI tools (e.g., refer to "buttons" or "arrows", NEVER refer to a slider if buttons are rendered).
4. **Block Math Formatting:** Put all equations on separate, dedicated block math lines (`$$\n...\n$$`) with double line breaks before and after. Never use single-line `$$ ... $$` inside paragraphs.
5. **No Double Minus:** Always wrap negative evaluated terms in parentheses (e.g., `1 - (-1) = 2` instead of `1 - -1 = 2`).
<!-- END:content-formatting-scannability-rules -->

<!-- BEGIN:continuous-learning-rules -->
## Continuous Learning & Retrospective Audit Protocol
CRITICAL RULE: We maintain a self-improving memory engine in `docs/lessons_learned_retrospective.md`.
Whenever a lesson, visual, or chapter is audited, fixed, or approved by the user:
1. **Log Retrospective**: Record (a) Initial Flaw/Mistake, (b) Fix Applied, and (c) Distilled Generalized Rule in `docs/lessons_learned_retrospective.md`.
2. **Update Rules**: Immediately update `.agents/AGENTS.md` and `docs/learning_curve_progression.md` with any new rules so future agents/conversations inherit the learning.
3. **Enforce Master Learnings**:
   - **No Technical Jargon Leakage**: Never use CS/engineering jargon (e.g. Encryption, Ciphers, Bijections) in beginner lessons. Use everyday physical metaphors (e.g. Gift Wrapper).
   - **No Math Scrollbars**: Never write long horizontal math strings in a single `$$ ... $$`. Break into multi-line block math with `\Downarrow`.
   - **Thinking Delays**: Always include a 1.2s processing delay (`processingExpr`, `delayMs: 1200`) and glowing indicators on machine execution buttons.
   - **Control Proximity**: Always keep playground-to-tools gap at `0.75rem` and set SVG scene origins around `baseY: 245-250` so controls sit immediately below visuals with zero awkward whitespace.
   - **Negative Axis Truncation**: Truncate unused negative axis spans to $-1.5$ units on positive-focused graphs to eliminate visual clutter.
   - **Distinct Function Line Colors**: Never color a function line green when the Y-axis is green; use Amber Gold (`#f59e0b`) or Coral Pink (`#f43f5e`).
   - **No 0-Slide 404 Routes**: Never seed empty placeholder chapters in the database.
   - **Visual Typography Scale**: Never generate tiny font sizes in SVG visual scenes. Always match visual SVG font scale to content legibility (minimum font-size 16px for secondary labels, 18px-24px for key text/formulas, 24px-30px for primary titles).
   - **High-Performance Solid Cards**: Do not use `backdrop-filter: blur(...)` on main content cards or headers. Use distinct solid card background colors (`#161e33` / `#122336`) with 1px borders, top accent strips (`3px solid #6366f1` / `#38bdf8`), and lightweight SVG shape accents for butter-smooth rendering.
<!-- END:continuous-learning-rules -->

