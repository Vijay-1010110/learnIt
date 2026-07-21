# Session Handoff

**Current State:** 
Project architecture is established with Prisma DB, Sandbox engines, and i18n support. 
Lesson 1 ("Observation Comes First") and Lesson 2 ("Objects and Quantities") are injected for Chapter 1 of the "The Language of Mathematics" course. Both English and Hindi variants are active.
We have formalized `docs/translation_rules.md` and `docs/course_generation_framework.md` (featuring the 10-point Teaching DNA).

**Important Notes for Next Agent:**
- The project is web-first but structured for future mobile app migration.
- Always check `docs/sandbox_catalog.md` before generating interactive slides. If the requested visual/mechanic doesn't exist, follow Rule 11 and write a Request Prompt for the Developer Agent.
- *Pending Tasks:* Need the Main Developer Agent to implement the `CLASSIFICATION` and `DIAGRAM_REVEAL` sandbox engines based on the specs in the brain artifacts.
