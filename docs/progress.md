# Progress Log

## [2026-07-12]
- Initialized Git repository.
- Defined project architecture and documentation structure.
- Scaffolded Next.js 15 (App Router) project with Vanilla CSS.
- Setup `docs/` tracking files to maintain progress, active tasks, and context across sessions.
- Pivoted architecture to a "Sandbox Game Engine" model where admins act as Level Editors and users play within constrained bounds.
- Decided on D3.js + GSAP for Manim-level 2D interactive animations.

## [2026-07-22]
- Centralized translation and localization rules in `docs/translation_rules.md`.
- Formalized the 10-point universal "Teaching DNA" template in `docs/course_generation_framework.md`.
- Implemented language-specific typography configuration (e.g. Hindi paragraph dividers, specialized heading margins) in `src/config/typography.ts`.
- Refactored `MarkdownRenderer.tsx` to dynamically consume the typography configuration based on language.
- Generated Request Prompts for missing `CLASSIFICATION` and `DIAGRAM_REVEAL` sandbox engines.
- Injected Lesson 2 ("Objects and Quantities" / "वस्तुएं और मात्राएं") for Chapter 1 into the database.
- Upgraded `SVG_SCENE` Engine (specifically `SVGSandbox2D` and `CustomSVGAsset`) to support raw `svgPath` strings, `cx`/`cy` transform origins, and `strokeDashoffset` bindings for complex mechanical animations like the moving bicycle.
