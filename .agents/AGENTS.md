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
CRITICAL RULE: This platform is built upon a very specific teaching philosophy. Before you create, edit, or propose any educational content (courses, chapters, lessons, slides, interactive sandboxes, quizzes, or scripts), you MUST first read `docs/learning_philosophy.md`.
1. You must apply these core principles (e.g. Curiosity Before Information, Reality Before Mathematics, Visual Thinking) in every piece of content.
2. If you are generating a slide or lesson, verify that it adheres to the "LearnIt Explanation Framework" and the "Slide Design Principles" before presenting it to the user.
<!-- END:learning-philosophy-rules -->

<!-- BEGIN:svg-visual-rules -->
## SVG & Visual Generation Rules
CRITICAL RULE: Every time you generate a visual, use text within a visual, create static images, or design SVGs, you MUST double-check for text overlap, overflow, and layout alignment.
- Account for variable character widths, especially when using monospace or wide sans-serif fonts.
- Ensure bounding boxes, background pills, and UI shapes are wide enough to accommodate the text they contain.
- If necessary, run coordinate math to verify text will not intersect other shapes or get clipped by the viewBox.
<!-- END:svg-visual-rules -->
