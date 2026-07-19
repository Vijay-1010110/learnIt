# LearnIt Sandbox Engine Catalog

This document is the **centralized source of truth** for all visual engines, interactive playgrounds, SVG components, and static visual assets currently supported by the LearnIt platform. 

> **Agent Instruction:** Whenever you add a new Sandbox Engine, an SVG object type, or upload a new interactive asset to `/public/assets`, you **MUST** update this file to reflect the new capability.

---

## 1. Playground Engines
These are the core React components that handle rendering and user interaction based on the `playgroundType` defined in the `sandboxConfigJson` database schema.

| Engine | Schema Version | Description | Key Features |
| :--- | :--- | :--- | :--- |
| **`2D_MATH`** | v1 / v2 | 2D Graphing Engine | Renders functions (`f(x)=sin(x)`), points, labels, and adjustable slider variables. |
| **`3D_PHYSICS`** | v2 | 3D Physics Engine | Uses Three.js to render 3D scenes (e.g., vectors, particles). Supports `responsiveLayout`. |
| **`SVG_SCENE`** | v2 | Interactive Vector Graphics | Animates SVG elements (e.g., gears, cannons) via mathematical bindings to variables. |
| **`EXPRESSION`** | v1 / v2 | Mathematical Expression Sandbox | Allows users to write and evaluate complex mathematical expressions dynamically. |
| **`QUIZ`** | v1 | Interactive Quizzes | Overrides graphing tools to present multiple-choice or input-based questions. |
| **`BAKED_ANIMATION`**| v3 | Media Player & Interactive Zones | Renders WebM, MP4, GIF, or SVG files. Supports **Interactive Click Zones** for "Observation Challenges" with win states and toast feedback. |

---

## 2. SVG Assets (`SVG_SCENE`)
When using the `SVG_SCENE` engine, you can spawn any of the following pre-built React SVG components by specifying the `assetType` property in the object array.

- **`gear`**: A mechanical gear that can be scaled and rotated (`rotation` bindings).
- **`cannon`**: A cannon graphic used for projectile physics simulations.
- **`ball`**: A simple sphere/ball for physics and kinematics (`x`/`y` position bindings).
- **`rocket`**: A spaceship graphic for acceleration/thrust visualizations.
- **`raw_svg` / `custom`**: A fallback component that attempts to render arbitrary SVG strings.

---

## 3. Public Media Assets (`BAKED_ANIMATION`)
The following static media files are available in `public/assets/interactives/` for use in the `BAKED_ANIMATION` engine (or any future engines). 

*When uploading new assets, prefer **WebM** for video (for transparency & performance) and **SVG** for graphics.*

- `/assets/interactives/candle_melting.gif` - Used for observation challenges (entropy, time, physical change).
- `/assets/interactives/observation_challenge.svg` - A fallback vector file for basic interaction testing.

---

## Maintenance Rules
1. If you add a new file to `src/components/sandbox/playgrounds`, update the **Playground Engines** table.
2. If you add a new file to `src/components/sandbox/assets`, map it in `SVGSandbox2D.tsx` and update the **SVG Assets** list here.
3. If you place a new media file into `public/assets/interactives`, log its path and purpose in the **Public Media Assets** list.
