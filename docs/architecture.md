# Architecture

## Tech Stack
- **Frontend Framework:** Next.js (React)
- **Styling:** Vanilla CSS with CSS Variables for theming
- **Animation & Graphing (Manim-Level):** D3.js + GSAP for extreme programmatic control and SVG morphing.
- **LaTeX Math Rendering:** KaTeX
- **Interactive 3D:** Three.js, React Three Fiber
- **State Management:** Zustand (Highly recommended for the complex Sandbox Game state)
- **i18n:** `next-intl` or similar for UI; DB relations for Content.

## Sandbox Game Engine
The core of the frontend is essentially a sandbox game engine. 
- Playgrounds are "levels". 
- The user interacts within constrained bounds.
- State is managed via Zustand, injecting allowed tools (e.g., specific sliders, drag targets) based on the Level Configuration.

## Admin & Content Management (Level Editor)
- Custom Next.js Admin Panel.
- Acts as a "Level Editor". Admins define the JSON configuration for a playground (e.g., initial physics state, allowed user tools, winning conditions, and math models).
- Content is structured in a database to support multi-language translations and infinite scaling.

## Data Model (High-Level)
- **Course:** (id, title, description, thumbnail)
- **Chapter:** (id, course_id, title, order)
- **Lesson/Level:** (id, chapter_id, title, text_content, order, sandbox_config_json)
- **Tool:** (id, type, properties)

## Mobile Migration Strategy
- Business logic and API calls are extracted into custom hooks.
- Interactive playgrounds are written as modular React components without DOM-specific dependencies where possible.
