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

## [2026-08-12 / 2026-08-13]
- Overhauled full platform UI/UX design: Landing page (`page.tsx`), Dashboard (`dashboard/page.tsx`), Profile (`profile/[userId]/page.tsx`), and Pro page (`pro/page.tsx`).
- Redesigned main application sidebar navigation (`GlobalShell.tsx` & `GlobalShell.module.css`) with collapsible mobile drawer, active state glows, and formal dark theme styling.
- Re-architected Slide Lesson Player (`LessonPlayer.tsx` & `LessonPlayer.module.css`): Slim 3-column top header bar, floating action navigation buttons (no solid bottom bar), multi-stop gradient background with floating background SVG light shapes (`bgShapeTopRight` & `bgShapeBottomLeft`).
- Replaced heavy `backdrop-filter` glassmorphism with high-performance solid card backgrounds (`#161e33` midnight indigo for Theory, `#122336` midnight ocean for Sandbox), top glowing border strips (`3px solid #6366f1` / `#38bdf8`), and lightweight corner SVG shape accents.
- Fixed top margin alignment and eliminated KaTeX horizontal scrollbar issues on mobile/desktop.

