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
