# AI Agent Operations Guide

Welcome, future AI Agent! If you have been spun up to work on the LearnIt codebase, this guide is your map.

## 1. Core Architecture
- **Framework:** Next.js 15 (App Router).
- **Database:** Prisma ORM with SQLite (for dev).
- **Styling:** Raw CSS Modules (`.module.css`) and global variables (`globals.css`). **No TailwindCSS** unless explicitly requested.
- **Interactive Engine:** We use a custom Sandbox Engine (React + HTML5 Canvas) driven by `sandboxConfigJson` stored in the `Slide` model.

## 2. Strict Rules (DO NOT BREAK)
1. **Never drop the `role` distinction:** We use decoupled tables (`User`, `Instructor`, `SuperAdmin`) for ultimate security. Do not merge them into a single `User` table.
2. **Super Admin Isolation:** Any route under `/super-admin` MUST use Edge Middleware blackholing (`return new NextResponse(null, { status: 404 })` if unauthorized) to prevent scanner probing.
3. **Sandbox Schema Versioning:** If you change how the Sandbox engine interprets `sandboxConfigJson`, you MUST write an adapter/migration in `migrations.ts`. Never break backward compatibility for older courses!
4. **Auto-Saving:** Lesson editing (`LessonEditor.tsx`) uses debounced auto-saving (2 seconds). Keep this intact and always show visual feedback (`Saving...`, `Saved ✅`).

## 3. Financial System Logic
When building out the payment gateways (Stripe/PayPal):
1. Create a `Transaction`.
2. Generate `Ledger` entries for the splits (Platform vs Instructor vs Affiliate).
3. Create an `Enrollment` for the `User`.
4. The Paywall logic in `lessons/[lessonId]/page.tsx` will automatically unlock the content once the `Enrollment` exists.

## 4. Troubleshooting File Locks (Windows)
If you encounter an `EPERM` error when running `npx prisma generate` or `npx prisma db push`, it means the Next.js dev server is holding a lock on `query_engine.dll`. 
- **Solution:** Instruct the user to kill the `npm run dev` process (`Ctrl+C`), then run the commands, then restart the server.
