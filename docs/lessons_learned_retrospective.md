# LearnIt Continuous Learning & Retrospective Audit Journal

## Purpose
This document serves as LearnIt's **Self-Improving Memory Engine**. 

Whenever a lesson or chapter is audited, fixed, or approved by the user, we log:
1. **Initial Flaw / Mistake**: What broke visually, textually, or interactively.
2. **Exact Fix Applied**: How the issue was resolved in code/config.
3. **Generalized Rule Extracted**: The distilled rule added to `.agents/AGENTS.md` and `docs/learning_curve_progression.md` so that future AI agents and developers **never repeat the same mistake**.

---

## Retrospective Log

### Entry 1 — [Chapter 7 / Lesson 1 & 7] KaTeX Horizontal Scrollbar on Mobile/Desktop
- **Initial Flaw**: A long single-line block math string `$$ f(\text{HELLO}) = \text{KHOOR} \implies f^{-1}(\text{KHOOR}) = \text{HELLO} $$` exceeded the max width of the markdown content column, triggering an ugly horizontal scrollbar.
- **Fix Applied**: Split the single-line string into 3 separate vertically stacked block math lines:
  $$\n f(\text{HELLO}) = \text{KHOOR} \n$$
  $$\n \Downarrow \n$$
  $$\n f^{-1}(\text{KHOOR}) = \text{HELLO} \n$$
- **Distilled Rule**: Never write long horizontal math strings inside a single `$$ ... $$` block. Break multi-step math into stacked, single-concept block lines separated by `\Downarrow` or double line breaks.

---

### Entry 2 — [Chapter 7 / Lesson 7] Overly Technical Jargon for Beginners
- **Initial Flaw**: Introductory Inverse Function lesson used *Caesar Cipher Shift Encryption (+3) & Decryption (-3)*, which alienated beginner learners who don't know computer science cryptography.
- **Fix Applied**: Replaced encryption cipher with a universally intuitive physical everyday metaphor: 🎁 **Gift Wrapper Machine ($f$) & Unwrapper Machine ($f^{-1}$)** (Input 🧸 Toy $\to$ 🎁 Gift Box $\to$ 🧸 Original Toy).
- **Distilled Rule**: Never use advanced computer science, engineering, or university-level terms (e.g., Encryption, Ciphers, Bijections, Surjections) in beginner lessons. Always ground concepts in everyday physical objects.

---

### Entry 3 — [Sandbox Engine / All Lessons] Instant Results Without Processing Time
- **Initial Flaw**: Clicking machine action buttons updated state instantly, robbing the learner of time to anticipate and observe the transformation.
- **Fix Applied**: Updated `SandboxTools.tsx` to support `processingExpr` and `delayMs: 1200`. Buttons disable on click, display `⚙️ Processing...` with a haptic pulse, wait 1.2s while showing glowing intermediate states, then complete.
- **Distilled Rule**: Function machine interactive tools must include a 1.2s processing delay and glowing intermediate indicator to encourage learner reflection.

---

### Entry 4 — [Chapter 7 / Lesson 1] SVG Text & Header Clearance Collisions
- **Initial Flaw**: Top title text in SVG scene overlapped with the vending machine box because vertical spacing was hardcoded too close (`baseY: 100`).
- **Fix Applied**: Shifted SVG title header to `baseY: 25` and main machine objects down to `baseY: 230`, ensuring a minimum 35px vertical clearance zone.
- **Distilled Rule**: Maintain at least 35px vertical clearance between SVG top headers and interactive machine objects. Bounding boxes and badges must have explicit padding for dynamic text.

---

### Entry 5 — [Sandbox Engine / Sliders] Range Slider Dragging Lockup
- **Initial Flaw**: Range sliders only updated when released, not while actively dragging on touchscreens/mice, because only `onChange` was bound.
- **Fix Applied**: Bound both `onInput` and `onChange` event handlers in `SandboxTools.tsx`, prioritized `tool.min`/`max` bounds, and added `touch-action: pan-x;` in CSS.
- **Distilled Rule**: Always attach dual `onInput` + `onChange` handlers and `touch-action: pan-x;` CSS to range sliders for real-time touch/mouse dragging.

---

### Entry 6 — [Routing & DB] 0-Slide Dummy Chapter 404 Errors
- **Initial Flaw**: Creating empty placeholder chapters in the database caused syllabus cards to navigate to 404 error routes.
- **Fix Applied**: Created `fix_ch7_404.ts` script to delete 0-slide dummy chapters so the syllabus links directly to populated chapters.
- **Distilled Rule**: Never seed empty 0-slide placeholder chapters in production/staging databases. Every chapter listed in the syllabus must have active slides.

---

### Entry 7 — [Chapter 8 / Puppeteer Visual Verification] Automated Snapshot Audit & SVG Text Clearance
- **Initial Flaw**: An array grouping error in slide content arrays caused Lesson 5 Slide 1 to render text from Lesson 4. Furthermore, SVG labels (`Coffee Shop` in City Map, `Steep Slope` header, `Blue Start (0,3)` badge) crossed diagonal lines.
- **Fix Applied**: Built `scripts/capture_snapshots.ts` using Puppeteer with admin JWT authentication to automatically capture screenshots of all lesson states into `artifacts/user_uploaded/`. Directly inspected PNG images, corrected slide array grouping, and adjusted SVG badge coordinates (`x="-95"`, `x="60"`).
- **Distilled Rule**: Always run automated Puppeteer visual verification (`npx tsx scripts/capture_snapshots.ts`) after building new interactive chapters to visually inspect SVG clearance, math block scannability, and slide text alignment.

---

### Entry 8 — [Sandbox Button Processing] State-Mutating `processingExpr` Unmounting Glitch
- **Initial Flaw**: Mutating `state` inside `processingExpr` (e.g. `processingExpr: "state = 15"`) to trigger loading states immediately invalidated the button's `visibleWhen` rule (e.g. `visibleWhen: "state == 1"`), causing the active button to unmount abruptly for 1 second before the target state button mounted.
- **Fix Applied**: Removed intermediate `state` assignments from `processingExpr` across all seed scripts. Relied on `delayMs: 800` to hold the button smoothly in its mounted `⚙️ Processing...` disabled state until `actionExpr` transitions state.
- **Distilled Rule**: Never mutate `state` inside `processingExpr` when the button's visibility depends on `visibleWhen: "state == X"`. Use `delayMs` alone to display the disabled `⚙️ Processing...` spinner smoothly without unmounting the button.

---

### Entry 9 — [Sandbox Evaluator] `mathjs` `&&` SyntaxError Fallback
- **Initial Flaw**: Evaluating expressions containing JS logical AND (`&&`) via `math.evaluate` threw `SyntaxError: Value expected (char 31)` because `mathjs` expects `and` or single bitwise `&`.
- **Fix Applied**: Added automatic fallback to JavaScript `Function` evaluation in `SVGSandbox2D.tsx`, `SandboxTools.tsx`, and `sandboxStore.ts` whenever an expression contains `&&` or `||` or throws a mathjs syntax error. Updated seed configs to use `and`.
- **Distilled Rule**: Enforce dual evaluation (MathJS + JS Function fallback) in all sandbox store expression runners to prevent syntax error crashes when configs combine JS logical operators with math expressions.

---

### Entry 10 — [Graphing Axes] Explicit Unit Numbers (1, 2, 3) on Ticks
- **Initial Flaw**: Coordinate plane axes rendered lines and points without explicit tick marks or unit numbers (`1`, `2`, `3`), making it hard for learners to visually connect coordinates like `(1, 1)` to axis values.
- **Fix Applied**: Added explicit tick marks and unit labels (`1`, `2`, `3`, `-1`) with subtle dashed grid lines on both X-axis and Y-axis in `getL3S1Config` and `getL3S2Config`.
- **Distilled Rule**: Always render explicit tick marks and unit numbers (`1`, `2`, `3`) on both X and Y axes whenever plotting points or demonstrating line equations.

---

### Entry 11 — [Graphing Layout] Truncating Unused Negative Axis Lines
- **Initial Flaw**: Axis lines and grid lines stretched across the entire SVG width ($350\text{px}$ to the left), creating excessive visual clutter on the negative side where no data points existed.
- **Fix Applied**: Truncated both Blue X-axis and Green Y-axis lines to extend only up to $-1.5$ units ($-60\text{px}$) on the negative side, and scoped dashed grid lines strictly within the active quadrant scope.
- **Distilled Rule**: Truncate unused negative axis spans to $-1.5$ units on positive-focused graphs to eliminate visual clutter and maintain clean visual hierarchy.

---

### Entry 12 — [Graphing Color System] Distinct Function Line Color Contrast
- **Initial Flaw**: The graphed line $Y = X$ was rendered in green (`#34d399`), matching the green color of the Y-axis (`#10b981`), making it hard to distinguish the function line from the Y-axis line.
- **Fix Applied**: Updated drawn function lines to use **Electric Amber Gold (`#f59e0b`)**, establishing a clear 3-color system: Blue X-axis (`#3b82f6`), Green Y-axis (`#10b981`), and Gold Function Line (`#f59e0b`).
- **Distilled Rule**: Never color a graphed function line green when the Y-axis is green. Always use a high-contrast highlight color (such as Amber Gold `#f59e0b` or Coral Pink `#f43f5e`) so function lines stand out distinctly from coordinate axes.

---

### Entry 13 — [Content & UI Layout] KaTeX Math Scrollbar & Tool Spacing
- **Initial Flaw**: Long inline descriptive text inside KaTeX `\text{...}` blocks (`\text{Line} = \{ \text{Infinite Points Following Rule } Y = X \}`) caused horizontal scrollbars on the left text container, and a large `2rem` gap separated the SVG playground from its controls.
- **Fix Applied**: Simplified KaTeX block math to concise implication notation (`\text{Line } Y = X \implies \text{Infinite Points}`) and reduced playground-to-tools flex gap from `2rem` to `0.75rem`.
- **Distilled Rule**: Avoid long text strings inside KaTeX `\text{...}` blocks. Keep math equations concise so they wrap/fit within text containers without horizontal scrollbars, and keep tool gaps tight (`0.75rem`) below interactive scenes.

---

### Entry 14 — [Global Layout] Chapter-Wide Visual Centering & Control Proximity
- **Initial Flaw**: Interactive buttons and sliders across Chapter 8 were situated far below SVG visual scenes due to top-heavy SVG offsets (`baseY: 200-210`) and large `2rem` container flex gaps.
- **Fix Applied**: Standardized playground-to-tools container flex gap to `0.75rem` (12px) in `DynamicSandboxLoader.tsx` and re-centered SVG scene origins to `baseY: 245-250` across all 11 slides in Chapter 8.
- **Distilled Rule**: Always center SVG scene origins around `baseY: 245-250` inside $800 \times 400$ viewBox canvases and maintain a tight `0.75rem` flex gap so interactive controls remain closely connected to their visual targets.

---

### Entry 15 — [Sandbox Evaluator] Binding Property Evaluation for Animated Objects
- **Initial Flaw**: Runner pointers did not move when state transitioned because the evaluator in `SVGSandbox2D.tsx` only evaluated `'x'` and `'y'` property bindings, causing `'baseX'`/`'baseY'` bindings to fall through unhandled.
- **Fix Applied**: Added explicit `'baseX'` and `'baseY'` case handlers to `SVGSandbox2D.tsx` and updated object bindings in `seed_ch8_graphing.ts` to use relative `'x'` and `'y'` offsets (`{ property: "x", expression: "(state >= 3) * 120" }`, `{ property: "y", expression: "-(state >= 3) * 120" }`).
- **Distilled Rule**: Use relative `'x'` and `'y'` property bindings for moving pointer objects so CSS transitions (`0.6s cubic-bezier`) automatically render smooth animated movement across coordinates.

---

### Entry 16 — [Visual Design & Typography] SVG Visual Text Font Sizes Matching Content Scale
- **Initial Flaw**: Small font sizes (`11px` - `14px`) in SVG visual scenes appeared tiny and difficult to read on desktop screens compared to the large, bold left-panel markdown content text.
- **Fix Applied**: Upgraded font sizes across all SVG visual scenes in `seed_ch10_trigonometry.ts` (minimum label size `16px-18px`, main formula/title size `18px-24px`, primary equations `24px-30px`).
---

### Entry 17 — [UI/UX & Performance] High-Performance Solid Cards vs Heavy Glassmorphism
- **Initial Flaw**: Heavy `backdrop-filter: blur(...)` glassmorphism on cards and headers caused unnecessary GPU rendering overhead and made card interiors look muddy/dull against radial gradient page backgrounds.
- **Fix Applied**: Removed `backdrop-filter: blur(...)` filters. Applied distinct solid card background fills (`#161e33` midnight indigo-slate for Theory, `#122336` midnight ocean-slate for Sandbox), top accent glowing strips (`3px solid #6366f1` / `#38bdf8`), 1px high-contrast borders, and lightweight corner SVG shape accents.
- **Distilled Rule**: Do not use `backdrop-filter: blur(...)` on main content cards or headers. Use distinct solid card background colors with 1px borders, top accent strips, and lightweight SVG shape accents for high-contrast, butter-smooth rendering.

---

*Note: As new chapters are approved or revised, append new entries above and update `.agents/AGENTS.md`.*


