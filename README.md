# 🧠 LearnIt

Welcome to **LearnIt**, a next-generation interactive learning platform heavily inspired by Brilliant.org. LearnIt is designed to deliver highly engaging, visually stunning, and rigorously interactive STEM education.

Unlike traditional video or text-based courses, LearnIt is built around a dynamic, data-driven **Sandbox Engine** that lets students manipulate variables in real-time, see live 2D/3D math and physics graphs update instantly, and learn by *doing*.

---

## ✨ Core Features

### 🏗️ 5-Tier Content Architecture
LearnIt utilizes a strictly typed, hierarchical database schema to organize massive amounts of educational content cleanly:
1. **Roadmap**: A curated path of learning (e.g., "Computer Science Fundamentals").
2. **Course**: A specific subject (e.g., "Linear Algebra").
3. **Chapter**: A topic grouping (e.g., "Vectors and Matrices").
4. **Lesson**: A specific concept (e.g., "Dot Products").
5. **Slide**: The fundamental unit of learning, containing Markdown theory and an interactive Sandbox.

### 🎮 The Sandbox Engine
The heart of LearnIt is the Sandbox. Slides do not just contain static images; they contain live, interactive playgrounds.
- **MathGraph2D**: A 2D Cartesian graphing engine for functions, vectors, and regions.
- **PhysicsGraph3D**: A 3D WebGL-powered rendering engine for spatial mathematics and physics simulations.
- **Markdown Live Expressions**: Mathematical expressions written in standard Markdown (e.g., `{{x + 5}}`) are evaluated and injected dynamically as the student moves sliders.

### 🛡️ Backwards-Compatible Migration Pipeline
As the platform evolves, the Sandbox Engine receives new features. To ensure older courses never break, LearnIt employs an **Adapter Pattern Migration Pipeline**. 
- The database stores raw JSON configurations for each slide.
- `src/components/sandbox/migrations.ts` automatically intercepts legacy configurations and migrates them in real-time on the frontend to match `SandboxConfigLatest`.
- **Zero database migrations required for engine updates.**

### 🤖 AI-Native Publishing (MCP Server)
LearnIt comes bundled with a local **Model Context Protocol (MCP)** server (`mcp-server.ts`). This allows AI agents to interface directly with the Prisma database to scaffold courses, generate chapters, and write intricate `SandboxConfigJson` configurations autonomously!

---

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server Actions)
- **Language**: TypeScript (Strict Mode)
- **Database**: SQLite
- **ORM**: [Prisma](https://www.prisma.io/)
- **Styling**: Vanilla CSS Modules (Optimized for performance and strict scoping)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Mathematics Engine**: [Math.js](https://mathjs.org/)

---

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Next, ensure your Prisma database is synced:

```bash
npx prisma db push
```

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the public course map, or visit `/admin` to access the Content Management System.

---

## ⚠️ Important Note for AI Agents & Developers

If you are modifying the Sandbox Engine (`MathGraph2D`, `PhysicsGraph3D`, `SandboxTools`), **DO NOT BREAK OLD COURSES**.
Please refer to the strict architectural guidelines defined in `.agents/AGENTS.md`. 
All breaking schema changes must bump `CURRENT_SCHEMA_VERSION` and implement a safe transformation function in `migrations.ts`.
