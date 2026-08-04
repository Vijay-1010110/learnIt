# LearnIt Developer Command & Workflow Manual

A quick-reference cheat sheet for developers and AI agents working on LearnIt.

---

## 1. Chat Slash Commands (UI Shortcuts)

| Slash Command | Usage / Purpose | When to Use |
| :--- | :--- | :--- |
| **/learn** | Persists a new rule, preference, or workflow instruction directly into agent memory (`AGENTS.md`). | When correcting an agent mistake or establishing a new design standard. |
| **/goal** | Enables autonomous long-running mode for multi-file epics, course seeding, or large refactors. | When delegating a big multi-step feature (e.g. building a whole new chapter). |
| **/grill-me** | Starts an interactive interview to align on design decisions and resolve ambiguity before coding. | When planning new visual engines, schema changes, or monetization models. |
| **/schedule** | Sets background timers or recurring cron schedules (e.g. polling dev server / builds). | When running long tasks or setting reminders. |
| **/browser** | Launches web browsing tools to interact with live web apps and inspect UI rendering. | When validating visual layouts or testing routes in the browser. |

---

## 2. Terminal Commands & Development Scripts

### Core Web Server & Database
```bash
# Start Next.js local development server (http://localhost:3000)
npm run dev

# Push Prisma schema changes to SQLite dev database
npx prisma db push

# Open Prisma Studio web GUI to view/edit database records
npx prisma studio
```

### Course Seeding & DB Cleanup Scripts
```bash
# Seed Chapter 7: Functions & Relations (Bilingual English & Hindi)
npx tsx scripts/seed_ch7_functions.ts

# Purge 0-slide dummy placeholder chapters (fixes 404 syllabus routes)
npx tsx scripts/fix_ch7_404.ts

# Launch LearnIt MCP Server (Serves Feature Request Framework to AI clients)
npx tsx scripts/mcp_server.ts
```

### Git & Version Control Workflow
```bash
# Check working tree status
git status

# Stage files for commit
git add .

# Commit with conventional commit tag
git commit -m "feat(course): completed Chapter X in Mathematical Foundations"
```

---

## 3. Lesson Creation & Audit Protocol

Whenever approving, editing, or auditing a lesson, run this quick check:

```text
Visual Audit ➔ Scannability Audit ➔ Jargon Audit ➔ Retrospective Update
```

1. **Visual Clearance**:
   - Top SVG header title at `baseY: 25`.
   - Main interactive machines at `baseY: 230` (minimum 35px vertical clearance).
2. **Math Block Formatting**:
   - Always place equations on dedicated block lines (`$$\n...\n$$`).
   - Stack multi-step math vertically using `\Downarrow`. Never allow single-line horizontal scrollbars.
3. **No Technical Jargon in Beginner Lessons**:
   - Re-ground abstract terms into physical objects (e.g., Vending Machine, Toaster, Gift Wrapper).
4. **Continuous Learning Log**:
   - If a fix or rule was made, append an entry to `docs/lessons_learned_retrospective.md` and update `.agents/AGENTS.md`.

---

## 4. Key Documentation Index

- [`docs/learning_curve_progression.md`](file:///d:/Antigravity%20projects/LearnIt/docs/learning_curve_progression.md) — Master Learning Curve & Terminology Matrix per chapter.
- [`docs/lessons_learned_retrospective.md`](file:///d:/Antigravity%20projects/LearnIt/docs/lessons_learned_retrospective.md) — Continuous Learning Log (Fixes & Distilled Rules).
- [`docs/sandbox_catalog.md`](file:///d:/Antigravity%20projects/LearnIt/docs/sandbox_catalog.md) — Centralized catalog of visual engines & SVG assets.
- [`.agents/AGENTS.md`](file:///d:/Antigravity%20projects/LearnIt/.agents/AGENTS.md) — Enforced system rules for all AI agents.
